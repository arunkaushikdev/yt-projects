import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec(`CREATE TABLE users (name TEXT, pw TEXT);
  INSERT INTO users VALUES ('asha', 'pw1'), ('admin', 'x9Zq');`);

function safeLogin(name, pw) {
  const q = db.prepare(
    "SELECT name FROM users WHERE name = ? AND pw = ?"
  );
  return q.get(name, pw)?.name ?? "no login";
}

console.log(safeLogin("admin' --", "wrong"));
console.log(safeLogin("x' OR '1'='1", "x"));
console.log(safeLogin("admin", "x9Zq"));
