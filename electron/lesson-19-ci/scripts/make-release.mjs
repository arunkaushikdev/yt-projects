// Makes a FAKE release folder for tests: latest.yml, and a small file
// that pretends to be the installer. Use: node make-release.mjs 0.2.0 dir
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export function makeRelease(version, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const name = `Expense-Tracker-Setup-${version}.exe`;
  const bytes = crypto.randomBytes(200 * 1024); // not a real installer
  fs.writeFileSync(path.join(dir, name), bytes);
  const sha512 = crypto.createHash("sha512").update(bytes).digest("base64");
  fs.writeFileSync(
    path.join(dir, "latest.yml"),
    [
      `version: ${version}`,
      "files:",
      `  - url: ${name}`,
      `    sha512: ${sha512}`,
      `    size: ${bytes.length}`,
      `path: ${name}`,
      `sha512: ${sha512}`,
      `releaseDate: '${new Date().toISOString()}'`,
      "",
    ].join("\n")
  );
}

// Run from the command line (not imported by a test)
if (process.argv[1].endsWith("make-release.mjs")) {
  const [version, dir] = process.argv.slice(2);
  makeRelease(version, dir);
}
