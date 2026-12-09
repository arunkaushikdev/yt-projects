import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "demo-"));
const git = (...a) => execFileSync("git",
  ["-c", "user.name=d", "-c", "user.email=d@d.io", ...a],
  { cwd: dir, encoding: "utf8" });
const file = path.join(dir, "config.js");

git("init", "-q");
fs.writeFileSync(file, 'key = "sk_live_51Hdemo"');
git("add", ".");
git("commit", "-q", "-m", "add config");
fs.writeFileSync(file, "key = process.env.KEY");
git("commit", "-q", "-am", "remove the secret");

const now = fs.readFileSync(file, "utf8");
console.log("in file now:", now.includes("sk_live"));
console.log("in history:", git("log", "-p").includes("sk_live"));
fs.rmSync(dir, { recursive: true, force: true });
