const fs = require('node:fs');
const path = require('node:path');

const MAX_SIZE = 512 * 1024; // keep the log small: one old file is enough
let file = null;

function initLogger(dir) {
  fs.mkdirSync(dir, { recursive: true });
  file = path.join(dir, 'app.log');
}

function write(level, message) {
  if (!file) return;
  try {
    // a full log moves to app.old.log, and we start a new one
    if (fs.existsSync(file) && fs.statSync(file).size > MAX_SIZE) {
      fs.renameSync(file, path.join(path.dirname(file), 'app.old.log'));
    }
    const time = new Date().toISOString();
    fs.appendFileSync(file, `${time} ${level.padEnd(5)} ${message}\n`);
  } catch {
    // logging must never crash the app
  }
}

// An Error has a stack, the useful part. Anything else becomes text.
const text = (value) =>
  value instanceof Error ? value.stack || value.message : String(value);

const log = {
  info: (message) => write('INFO', text(message)),
  warn: (message) => write('WARN', text(message)),
  error: (message) => write('ERROR', text(message)),
  path: () => file,
};

module.exports = { initLogger, log };
