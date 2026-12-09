import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
const hash = (n, p) =>
  crypto.scryptSync(p, n, 16).toString("hex");

db.exec("CREATE TABLE users (name TEXT, pw TEXT)");
db.prepare("INSERT INTO users VALUES (?, ?)")
  .run("asha", hash("asha", "pw-1"));

export function login(name, pw) {
  const sql = "SELECT name FROM users WHERE name = ? AND pw = ?";
  return db.prepare(sql).get(name, hash(name, pw))?.name;
}
