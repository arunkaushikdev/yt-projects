import crypto from "node:crypto";

const hash = (t) =>
  crypto.createHash("sha256").update(t).digest("hex");

console.log(hash("password123"));
console.log(hash("password123") === hash("password123"));
console.log(hash("password124") === hash("password123"));

const leaked = hash("password123");
const guesses = ["123456", "qwerty", "password123", "letmein"];

for (const g of guesses) {
  if (hash(g) === leaked) console.log("cracked:", g);
}
