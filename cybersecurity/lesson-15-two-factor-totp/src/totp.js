import { code } from "./hotp.js";

const secret = "12345678901234567890";
const step = (s) => Math.floor(s / 30);
const used = new Set();

function verify(typed, now) {
  for (const d of [-1, 0, 1]) {
    const n = step(now) + d;
    if (code(secret, n) === typed && !used.has(n)) {
      used.add(n);
      return true;
    }
  }
  return false;
}

const typed = code(secret, step(1111111109));
console.log(verify(typed, 1111111109));
console.log(verify(typed, 1111111109));
console.log(verify("000000", 1111111109));
