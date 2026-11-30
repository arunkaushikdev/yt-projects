const { DatabaseSync } = require('node:sqlite'); // built into Electron 45 (Node 24): nothing to install

// Each entry is one schema version. Never edit an old one: add a new one at the end.
const MIGRATIONS = [
  // v1: the table
  `CREATE TABLE expenses (
     id       INTEGER PRIMARY KEY AUTOINCREMENT,
     title    TEXT NOT NULL,
     amount   REAL NOT NULL CHECK (amount > 0),
     category TEXT NOT NULL,
     date     TEXT NOT NULL
   )`,
  // v2: an index so month filters stay fast with thousands of rows
  `CREATE INDEX idx_expenses_date ON expenses (date)`,
  // v3: a new column. Old rows get the default value
  `ALTER TABLE expenses ADD COLUMN note TEXT NOT NULL DEFAULT ''`,
  // v4: small key-value settings (the monthly budget lives here)
  `CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
];

function migrate(db) {
  let version = db.prepare('PRAGMA user_version').get().user_version;
  while (version < MIGRATIONS.length) {
    db.exec('BEGIN');
    try {
      db.exec(MIGRATIONS[version]);
      version += 1;
      db.exec(`PRAGMA user_version = ${version}`);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK'); // a half-done migration must never stay
      throw err;
    }
  }
  return version;
}

function openDb(file) {
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL');
  migrate(db);
  return db;
}

function createStore(db) {
  const list = db.prepare('SELECT id, title, amount, category, date, note FROM expenses ORDER BY date DESC, id DESC');
  const insert = db.prepare('INSERT INTO expenses (title, amount, category, date, note) VALUES (?, ?, ?, ?, ?)');
  const remove = db.prepare('DELETE FROM expenses WHERE id = ?');
  const stats = db.prepare('SELECT COUNT(*) AS count, COALESCE(SUM(amount), 0) AS total FROM expenses');
  const clear = db.prepare('DELETE FROM expenses');
  const getSetting = db.prepare('SELECT value FROM settings WHERE key = ?');
  const putSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  const monthSum = db.prepare("SELECT COALESCE(SUM(amount), 0) AS total FROM expenses WHERE substr(date, 1, 7) = ?");
  const byCategory = db.prepare('SELECT category, SUM(amount) AS total FROM expenses GROUP BY category ORDER BY total DESC');

  return {
    list: () => list.all(),
    add: (e) => {
      const r = insert.run(e.title, e.amount, e.category, e.date, e.note ?? '');
      return { id: Number(r.lastInsertRowid), title: e.title, amount: e.amount, category: e.category, date: e.date, note: e.note ?? '' };
    },
    remove: (id) => remove.run(id).changes,
    // many rows, ONE transaction: all or nothing, and much faster
    addMany: (rows) => {
      db.exec('BEGIN');
      try {
        for (const e of rows) insert.run(e.title, e.amount, e.category, e.date, e.note ?? '');
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
      return rows.length;
    },
    clear: () => clear.run().changes,
    categories: () => byCategory.all(),
    stats: () => ({ ...stats.get(), top: byCategory.get()?.category ?? null }),
    getSetting: (key) => getSetting.get(key)?.value,
    setSetting: (key, value) => { putSetting.run(key, String(value)); },
    monthTotal: (month) => monthSum.get(month).total,
    count: () => stats.get().count,
  };
}

module.exports = { openDb, createStore, migrate, MIGRATIONS };
