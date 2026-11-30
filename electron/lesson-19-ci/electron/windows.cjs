const { BrowserWindow } = require('electron');
const path = require('node:path');
const { webPreferences } = require('./security.cjs');

// A second window: a live report you can put on another monitor.
// We keep ONE reference, so choosing the menu item again focuses it instead of opening a copy.
let report = null;

function openReport(load) {
  if (report && !report.isDestroyed()) {
    if (report.isMinimized()) report.restore();
    report.focus();
    return report;
  }
  report = new BrowserWindow({
    width: 760,
    height: 640,
    title: 'Expense Report',
    webPreferences: webPreferences(path.join(__dirname, 'preload.cjs')),
  });
  report.on('page-title-updated', (event) => event.preventDefault()); // keep our own title
  load(report, 'report'); // the page shows the report view when the address ends with #report
  report.on('closed', () => { report = null; });
  return report;
}

module.exports = { openReport };
