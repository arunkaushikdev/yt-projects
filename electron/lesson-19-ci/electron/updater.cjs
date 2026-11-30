const { app, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const { log } = require('./logger.cjs');

// For tests and demos only: UPDATE_URL points to a folder with latest.yml
const testUrl = process.env.UPDATE_URL;
if (testUrl) {
  autoUpdater.setFeedURL({ provider: 'generic', url: testUrl });
  autoUpdater.forceDevUpdateConfig = true; // allow checks when not packaged
}

autoUpdater.logger = log; // it calls log.info, log.warn and log.error
autoUpdater.autoDownload = true; // download in the background
autoUpdater.autoInstallOnAppQuit = !testUrl; // install when the user quits

// Our own lines in the log: easy to find, easy to test
autoUpdater.on('update-available', (info) => {
  log.info(`Update available: ${info.version}`);
});
autoUpdater.on('update-not-available', () => {
  log.info(`Update: ${app.getVersion()} is the latest version`);
});
autoUpdater.on('update-downloaded', (info) => {
  log.info(`Update downloaded: ${info.version}`);
});
autoUpdater.on('error', (error) => {
  log.error(`Update failed: ${error.message}`);
});

function checkForUpdates() {
  // Never crash because the network is down
  return autoUpdater.checkForUpdates().catch((error) => {
    log.error(`Update check failed: ${error.message}`);
  });
}

// A few seconds after the start, so the check never slows the window
function scheduleUpdateCheck() {
  if (!app.isPackaged && !testUrl) return; // not when running from source
  setTimeout(checkForUpdates, 3000);
}

// The menu item: tell the user what happened, in plain words
async function checkAndTell(win) {
  const result = await checkForUpdates();
  const found = result && result.updateInfo.version !== app.getVersion();
  dialog.showMessageBox(win, {
    title: 'Updates',
    message: found
      ? `Version ${result.updateInfo.version} is coming`
      : 'You are up to date',
    detail: found
      ? 'It downloads in the background. It installs when you quit.'
      : `Version ${app.getVersion()} is the latest.`,
  });
}

module.exports = { scheduleUpdateCheck, checkAndTell };
