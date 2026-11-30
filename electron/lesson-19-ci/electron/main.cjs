const { app, BrowserWindow, Menu, ipcMain, session, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const { clipboard } = require('electron');
const { openDb, createStore } = require('./db.cjs');
const { buildAppMenu, showExpenseMenu, openLink } = require('./menu.cjs');
const { createTray, showWindow } = require('./tray.cjs');
const { loadState, keepState } = require('./window-state.cjs');
const { openReport } = require('./windows.cjs');
const { checkBudget } = require('./budget.cjs');
const {
  webPreferences,
  hardenContents,
  lockPermissions,
  secureIpc,
  pageUrl,
} = require('./security.cjs');
const { initLogger, log } = require('./logger.cjs');
const { setupErrorHandling } = require('./errors.cjs');
const { mark } = require('./perf.cjs');
const { scheduleUpdateCheck, checkAndTell } = require('./updater.cjs');
const {
  getSettings, setSetting, applySavedTheme,
} = require('./settings.cjs');

// Tests set this: an empty data folder, so they never touch the real one
const testDir = process.env.EXPENSES_DATA_DIR;
if (testDir) app.setPath('userData', testDir);
// One copy of the app only. A second launch asks the first one to come forward, then quits.
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();
let mainWindow = null;
app.on('second-instance', () => mainWindow && showWindow(mainWindow));

let quitting = false; // true once the user chose Quit
app.on('before-quit', () => { quitting = true; });

const isDev = process.argv.includes('--dev');
const startHidden = process.argv.includes('--hidden'); // from the login item

// Logging and error handling start first, so even the earliest problem is recorded
initLogger(path.join(app.getPath('userData'), 'logs'));
setupErrorHandling();
log.info(`Starting ${app.getVersion()}, Electron ${process.versions.electron}`);

// Safe by default: check every caller, harden every window
secureIpc(ipcMain, pageUrl(isDev));
app.on('web-contents-created', (event, contents) => hardenContents(contents));

// Production only: our own files may run, nothing else
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-src 'none'",
].join('; ');

function isValidExpense(e) {
  return (
    typeof e === 'object' &&
    e !== null &&
    typeof e.title === 'string' &&
    e.title.length <= 100 &&
    Number.isFinite(e.amount) &&
    e.amount > 0 &&
    typeof e.category === 'string' &&
    typeof e.date === 'string'
  );
}

// CSV: one line per expense. A title with a comma goes inside quotes.
const cell = (v) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

function toCsv(expenses) {
  const rows = expenses.map((e) =>
    [e.id, e.title, e.amount, e.category, e.date].map(cell).join(',')
  );
  return ['id,title,amount,category,date', ...rows].join('\n') + '\n';
}

function parseLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  return [...out, cur];
}

// ---- the database lives in ONE file in the user data folder -------------------------------
let store;
function startDatabase() {
  const db = openDb(path.join(app.getPath('userData'), 'expenses.db'));
  store = createStore(db);
  importOldJson(); // lesson 4/5 users: bring their expenses.json along, once
}

async function importOldJson() {
  const oldFile = path.join(app.getPath('userData'), 'expenses.json');
  if (store.count() > 0) return;
  try {
    const old = JSON.parse(await fs.readFile(oldFile, 'utf8'));
    const rows = old.filter(isValidExpense);
    if (rows.length) store.addMany(rows);
    await fs.rename(oldFile, oldFile + '.bak'); // keep a backup, never delete user data
  } catch {
    // no old file: nothing to import
  }
}

// Several windows can be open: tell all of them to re-read the database
const refreshAll = () => BrowserWindow.getAllWindows().forEach((w) => w.webContents.send('menu:action', 'refresh'));

// Load the app into a window. A hash like #report tells the page which view to show.
const loadPage = (win, hash = '') =>
  isDev
    ? win.loadURL('http://localhost:5173' + (hash ? '#' + hash : '')) // Vite dev server: hot reload
    : win.loadFile(path.join(__dirname, '../dist/index.html'), hash ? { hash } : undefined); // built files

ipcMain.handle('expenses:list', () => store.list());

ipcMain.handle('expenses:add', (event, expense) => {
  if (!isValidExpense(expense)) throw new Error('Invalid expense');
  const saved = store.add(expense);
  checkBudget(store, BrowserWindow.fromWebContents(event.sender)); // may show a notification
  refreshAll(); // every open window re-reads the list
  return saved;
});

ipcMain.handle('expenses:remove', (event, id) => {
  if (!Number.isInteger(id)) throw new Error('Invalid id');
  const removed = store.remove(id) === 1;
  refreshAll(); // the report window follows
  return removed;
});

ipcMain.handle('expenses:stats', () => store.stats());

// Export reads straight from the database: the page cannot send us fake data any more
ipcMain.handle('expenses:export-csv', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: 'Export expenses',
    defaultPath: 'expenses.csv',
    filters: [{ name: 'CSV file', extensions: ['csv'] }],
  });
  if (canceled) return { canceled: true };
  const expenses = store.list();
  await fs.writeFile(filePath, toCsv(expenses));
  return { canceled: false, filePath, count: expenses.length };
});

// One place turns text into expenses: the Import dialog, drag and drop, and paste all use it.
// A row is "id,title,amount,category,date" (our own export) or "title,amount,category,date".
function importText(text) {
  const rows = text
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map(parseLine)
    .filter((cols) => cols[0] !== 'id' && cols[0] !== 'title') // skip a header row
    .map((cols) => {
      const [title, amount, category, date] = cols.length >= 5 ? cols.slice(1) : cols;
      return { title, amount: Number(amount), category, date };
    });
  const good = rows.filter(isValidExpense);
  store.addMany(good); // one transaction
  refreshAll(); // the new rows show up in every window
  return { imported: good.length, skipped: rows.length - good.length };
}

ipcMain.handle('expenses:import-csv', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    title: 'Import expenses',
    properties: ['openFile'],
    filters: [{ name: 'CSV file', extensions: ['csv'] }],
  });
  if (canceled) return { canceled: true };
  const text = await fs.readFile(filePaths[0], 'utf8');
  return { canceled: false, ...importText(text) };
});

// Drag and drop: the page reads the dropped file and sends its TEXT. We never take a file path from the page.
ipcMain.handle('expenses:import-text', (event, text) => {
  if (typeof text !== 'string' || text.length > 1_000_000) throw new Error('Invalid text');
  return importText(text);
});

// Clipboard: main reads and writes it, and only when the user asks
// In Electron 45 the clipboard functions return promises: always await them
ipcMain.handle('clipboard:paste-expenses', async () => importText(await clipboard.readText()));

ipcMain.handle('clipboard:copy-summary', async () => {
  const { count, total } = store.stats();
  const lines = store.categories().map((c) => `${c.category}: ${c.total}`);
  const summary = [`Expenses: ${count}, total ${total}`, ...lines].join('\n');
  await clipboard.writeText(summary);
  return summary;
});

// The monthly budget: the page asks, main keeps it in the settings table
ipcMain.handle('budget:get', () => Number(store.getSetting('budget') ?? 0));
ipcMain.handle('budget:set', (event, amount) => {
  if (!Number.isFinite(amount) || amount < 0) throw new Error('Invalid budget');
  store.setSetting('budget', amount);
  store.setSetting('notified_month', ''); // a new budget can be exceeded again
  return amount;
});

// The menu item "Clear all expenses" asks first. A native message box, with Cancel as the safe default.
async function clearAll(win) {
  const { response } = await dialog.showMessageBox(win, {
    type: 'warning',
    buttons: ['Cancel', 'Delete all'],
    defaultId: 0,
    cancelId: 0,
    title: 'Clear all expenses',
    message: 'Delete every expense?',
    detail: 'This cannot be undone.',
  });
  if (response !== 1) return;
  store.clear();
  refreshAll(); // and the report window empties too
}

// Right-click on an expense: the page tells us which one, main builds and shows the native menu
ipcMain.handle('expenses:context-menu', (event, expense) => {
  if (!Number.isInteger(expense?.id) || typeof expense?.title !== 'string') throw new Error('Invalid expense');
  showExpenseMenu(BrowserWindow.fromWebContents(event.sender), expense);
});

// The page sends a KEY ('course', 'code'), never a URL
ipcMain.handle('help:open-link', (event, key) => openLink(key));

// Settings: the page asks, main validates, saves and applies them
ipcMain.handle('settings:get', () => getSettings(store));
ipcMain.handle('settings:set', (event, key, value) => {
  const settings = setSetting(store, key, value);
  refreshAll(); // the other window follows
  return settings;
});

// The page reports its own errors. Capped, so it cannot flood the log.
function logPageError(message) {
  if (typeof message !== 'string') throw new Error('Invalid message');
  log.error(`[page] ${message.slice(0, 2000)}`);
}
ipcMain.handle('log:page-error', (event, message) => logPageError(message));

function createWindow() {
  const state = loadState(store); // last size and position, or the defaults
  const win = new BrowserWindow({
    width: state.width,
    height: state.height,
    x: state.x,
    y: state.y,
    title: 'Expense Tracker',
    show: false, // shown when ready: no white flash
    webPreferences: webPreferences(path.join(__dirname, 'preload.cjs')),
  });

  win.once('ready-to-show', () => {
    mark('window ready to show');
    if (startHidden) return; // started at login: wait in the tray
    if (state.maximized) win.maximize();
    win.show();
  });
  keepState(win, store);
  mainWindow = win;

  // Closing the window hides it to the tray. Only Quit really quits.
  win.on('close', (event) => {
    if (!quitting) {
      event.preventDefault();
      win.hide();
    }
  });
  createTray(win, { onQuit: () => app.quit() });

  Menu.setApplicationMenu(
    buildAppMenu(win, {
      onClearAll: () => clearAll(win),
      onOpenReport: () => openReport(loadPage),
      onCheckUpdates: () => checkAndTell(win),
    })
  );

  loadPage(win);
  mark('page requested');
}

app.whenReady().then(() => {
  if (!gotLock) return;
  mark('app ready');
  startDatabase();
  mark('database open');
  applySavedTheme(store);
  lockPermissions(session.defaultSession);
  if (!isDev) {
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          'Content-Security-Policy': [CSP],
        },
      });
    });
  }
  createWindow();
  scheduleUpdateCheck();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
