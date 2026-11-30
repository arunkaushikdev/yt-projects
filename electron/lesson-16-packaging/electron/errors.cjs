const { app, dialog, crashReporter, BrowserWindow } = require('electron');
const { log } = require('./logger.cjs');

function setupErrorHandling() {
  // 1. Errors that nobody caught in main: log them, and tell the user
  process.on('uncaughtException', (error) => {
    log.error(error);
    dialog.showErrorBox(
      'Unexpected error',
      `${error.message}\n\nThe details are in the log file.`
    );
  });
  process.on('unhandledRejection', (reason) => log.error(reason));

  // 2. The page crashed or was killed: log it, and offer to reload
  app.on('render-process-gone', async (event, contents, details) => {
    log.error(`Page process gone: ${details.reason} (${details.exitCode})`);
    const win = BrowserWindow.fromWebContents(contents);
    if (!win || details.reason === 'clean-exit') return;
    const { response } = await dialog.showMessageBox(win, {
      type: 'error',
      buttons: ['Reload', 'Quit'],
      defaultId: 0,
      cancelId: 1,
      title: 'The page crashed',
      message: 'The Expense Tracker page crashed.',
      detail: 'Your expenses are safe in the database.',
    });
    if (response === 0) contents.reload();
    else app.quit();
  });

  // 3. A window that stops answering, and other helper processes that die
  app.on('browser-window-created', (event, win) => {
    win.on('unresponsive', () => log.warn('The window is not responding'));
    win.on('responsive', () => log.info('The window responds again'));
  });
  app.on('child-process-gone', (event, details) => {
    log.error(`${details.type} process gone: ${details.reason}`);
  });

  // 4. Native crash dumps are written to this computer. Nothing is uploaded.
  crashReporter.start({ uploadToServer: false });
}

module.exports = { setupErrorHandling };
