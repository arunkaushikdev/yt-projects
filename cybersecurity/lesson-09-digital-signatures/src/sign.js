import crypto from "node:crypto";

const vendor = crypto.generateKeyPairSync("ed25519");
const msg = Buffer.from("update-v2.zip sha256=9f3a");
const sig = crypto.sign(null, msg, vendor.privateKey);
console.log("signature bytes:", sig.length);

const ok = crypto.verify(null, msg, vendor.publicKey, sig);
console.log("genuine update:", ok);

const evil = Buffer.from("update-v2.zip sha256=BAD1");
const v = (m, s) => crypto.verify(null, m, vendor.publicKey, s);
console.log("changed message:", v(evil, sig));

const attacker = crypto.generateKeyPairSync("ed25519");
const fake = crypto.sign(null, msg, attacker.privateKey);
console.log("signed by attacker:", v(msg, fake));
