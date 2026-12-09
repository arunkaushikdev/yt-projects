import { encrypt, decrypt } from "./box.js";

const box = encrypt("Pay Ravi 100 rupees");
box.data[4] ^= 1;

try {
  console.log(decrypt(box));
} catch (e) {
  console.log("Tampering detected:", e.message);
}
