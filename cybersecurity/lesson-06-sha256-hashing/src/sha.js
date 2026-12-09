import crypto from "node:crypto";
import fs from "node:fs";

const fileHash = (f) => crypto.createHash("sha256")
  .update(fs.readFileSync(f)).digest("hex");

fs.writeFileSync("app.txt", "installer v1.0");
const published = fileHash("app.txt");

console.log("original ok:", fileHash("app.txt") === published);
fs.writeFileSync("app.txt", "installer v1.0!");
console.log("after swap ok:", fileHash("app.txt") === published);
