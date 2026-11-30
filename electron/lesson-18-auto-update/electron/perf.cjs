const { app } = require('electron');
const { log } = require('./logger.cjs');

const marks = {};

// Milliseconds since this process started
const since = () => Math.round(process.uptime() * 1000);

// Remember one startup moment, and write it to the log
function mark(name) {
  marks[name] = since();
  log.info(`Startup: ${name} at ${marks[name]} ms`);
}

// The memory of every Electron process, in megabytes
function memoryReport() {
  const rows = app.getAppMetrics().map((p) => ({
    type: p.type,
    mb: Math.round(p.memory.workingSetSize / 1024),
  }));
  const total = rows.reduce((sum, row) => sum + row.mb, 0);
  return { rows, total };
}

// Everything, as text for a dialog
function report() {
  const { rows, total } = memoryReport();
  return [
    ...Object.entries(marks).map(([name, ms]) => `${name}: ${ms} ms`),
    '',
    ...rows.map((row) => `${row.type}: ${row.mb} MB`),
    `Total: ${total} MB`,
  ].join('\n');
}

module.exports = { mark, report };
