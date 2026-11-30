const { shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// ---- 1. Every window gets the same safe settings ----------------------
// Isolated from our code, no Node in the page, and a sandbox around it.
const webPreferences = (preload) => ({
  preload,
  contextIsolation: true,
  nodeIntegration: false,
  sandbox: true,
  webSecurity: true,
});

// ---- 2. Only these websites may be opened, and only over https --------
const ALLOWED_HOSTS = ['www.youtube.com', 'github.com'];

function isSafeExternal(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && ALLOWED_HOSTS.includes(u.hostname);
  } catch {
    return false; // not even a valid address
  }
}

function openSafely(url) {
  if (!isSafeExternal(url)) return false;
  shell.openExternal(url);
  return true;
}

// ---- 3. Every webContents, now and in the future ----------------------
function hardenContents(contents) {
  // The page may never navigate away from the page we loaded
  contents.on('will-navigate', (event, url) => {
    if (url !== contents.getURL()) event.preventDefault();
  });
  // No Electron window for window.open: safe links use the real browser
  contents.setWindowOpenHandler(({ url }) => {
    openSafely(url);
    return { action: 'deny' };
  });
  // We never use <webview>, so nobody can attach one
  contents.on('will-attach-webview', (event) => event.preventDefault());
}

// ---- 4. No permission is granted: camera, microphone, location ... ----
function lockPermissions(session) {
  session.setPermissionRequestHandler((contents, permission, callback) => {
    callback(false);
  });
  session.setPermissionCheckHandler(() => false);
}

// ---- 5. IPC: only our own page, in its top frame, may call a handler ---
function secureIpc(ipcMain, appUrl) {
  const handle = ipcMain.handle.bind(ipcMain);
  ipcMain.handle = (channel, listener) =>
    handle(channel, (event, ...args) => {
      const frame = event.senderFrame;
      const trusted =
        frame && frame === event.sender.mainFrame && frame.url.startsWith(appUrl);
      if (!trusted) throw new Error('Untrusted sender');
      return listener(event, ...args);
    });
}

// Where our page lives: the Vite server, or the built file
const pageUrl = (isDev) =>
  isDev
    ? 'http://localhost:5173/'
    : pathToFileURL(path.join(__dirname, '../dist/index.html')).href;

module.exports = {
  webPreferences,
  isSafeExternal,
  openSafely,
  hardenContents,
  lockPermissions,
  secureIpc,
  pageUrl,
};
