const { Tray, Menu, nativeImage } = require('electron');
const path = require('node:path');

// A tray icon lives in the system tray (Windows), the menu bar (macOS) or the status area (Linux).
// Keep the Tray object in a variable: if it is garbage collected, the icon disappears.
let tray = null;

function showWindow(win) {
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function createTray(win, { onQuit }) {
  const icon = nativeImage.createFromPath(path.join(__dirname, 'tray.png'));
  tray = new Tray(icon);
  tray.setToolTip('Expense Tracker');

  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: 'Show Expense Tracker', click: () => showWindow(win) },
      {
        label: 'Add expense',
        click: () => {
          showWindow(win);
          win.webContents.send('menu:action', 'new'); // same message the File menu sends
        },
      },
      { type: 'separator' },
      { label: 'Quit', click: onQuit },
    ])
  );

  // A click on the icon shows or hides the window
  tray.on('click', () => (win.isVisible() ? win.hide() : showWindow(win)));
  return tray;
}

module.exports = { createTray, showWindow };
