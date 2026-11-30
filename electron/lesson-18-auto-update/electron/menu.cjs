const { app, Menu, clipboard, dialog, shell } = require('electron');
const { openSafely } = require('./security.cjs');
const { log } = require('./logger.cjs');
const perf = require('./perf.cjs');

const isMac = process.platform === 'darwin';

// The page can ask for a link by KEY. It never sends a URL, so it can never open a bad one.
const LINKS = {
  course: 'https://www.youtube.com/@happylearninghq',
  code: 'https://github.com/arunkaushikdev/yt-projects',
};

function openLink(key) {
  const url = LINKS[key];
  if (!url) throw new Error('Unknown link');
  if (!openSafely(url)) throw new Error('Link not allowed');
}

// Menu clicks run in main. To reach the page we send a small message: a plain string, nothing else.
// A small box with the startup times and the memory
function showPerformance(win) {
  dialog.showMessageBox(win, {
    title: 'Performance',
    message: 'Startup and memory',
    detail: perf.report(),
  });
}

function buildAppMenu(win, { onClearAll, onOpenReport, onCheckUpdates }) {
  const send = (action) => () => win.webContents.send('menu:action', action);

  const template = [
    ...(isMac ? [{ role: 'appMenu' }] : []),
    {
      label: 'File',
      submenu: [
        { label: 'New expense', accelerator: 'CmdOrCtrl+N', click: send('new') },
        { type: 'separator' },
        { label: 'Import CSV…', accelerator: 'CmdOrCtrl+I', click: send('import') },
        { label: 'Export CSV…', accelerator: 'CmdOrCtrl+E', click: send('export') },
        { label: 'Copy summary', accelerator: 'CmdOrCtrl+Shift+C', click: send('copy') },
        { label: 'Paste expenses', accelerator: 'CmdOrCtrl+Shift+V', click: send('paste') },
        { type: 'separator' },
        { label: 'Settings…', click: send('settings') },
        isMac ? { role: 'close' } : { role: 'quit' },
      ],
    },
    { role: 'editMenu' }, // undo, redo, cut, copy, paste: ready made
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { role: 'togglefullscreen' },
        { type: 'separator' },
        { label: 'Open report window', accelerator: 'CmdOrCtrl+Shift+P', click: onOpenReport },
      ],
    },
    {
      label: 'Expenses',
      submenu: [{ label: 'Clear all expenses…', click: onClearAll }],
    },
    {
      role: 'help',
      submenu: [
        {
          label: 'About Expense Tracker',
          click: () =>
            dialog.showMessageBox(win, {
              type: 'info',
              title: 'About',
              message: 'Expense Tracker',
              detail: `Version ${app.getVersion()}\nBuilt with Electron ${process.versions.electron}`,
            }),
        },
        { label: 'Watch the course', click: () => openLink('course') },
        { label: 'Get the code', click: () => openLink('code') },
        { type: 'separator' },
        { label: 'Show log file', click: () => shell.showItemInFolder(log.path()) },
        { label: 'Performance…', click: () => showPerformance(win) },
        { label: 'Check for Updates…', click: onCheckUpdates },
        // Test items: only in development, never in the packaged app
        ...(app.isPackaged
          ? []
          : [
              { label: 'Simulate an uncaught error', click: send('error-test') },
              { label: 'Simulate a page error', click: send('crash-test') },
              {
                label: 'Crash the page',
                click: () => win.webContents.forcefullyCrashRenderer(),
              },
            ]),
      ],
    },
  ];

  return Menu.buildFromTemplate(template);
}

// Right-click menu for one expense. Built fresh each time, so it always matches the row.
function showExpenseMenu(win, expense) {
  const menu = Menu.buildFromTemplate([
    { label: 'Copy title', click: () => clipboard.writeText(expense.title) },
    { type: 'separator' },
    { label: 'Delete', click: () => win.webContents.send('menu:action', `delete:${expense.id}`) },
  ]);
  menu.popup({ window: win });
}

module.exports = { buildAppMenu, showExpenseMenu, openLink };
