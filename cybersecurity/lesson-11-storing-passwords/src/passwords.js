import crypto from "node:crypto";

const time = (fn) => {
  const t = performance.now();
  fn();
  return performance.now() - t;
};
const h = crypto.createHash("sha256");
const fast = time(() => h.update("guess").digest());
const slow = time(() => crypto.scryptSync("guess", "salt", 32));
console.log("scrypt is 100 times slower:", slow > fast * 100);
