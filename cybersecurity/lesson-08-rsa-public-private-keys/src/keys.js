import crypto from "node:crypto";

const { publicKey, privateKey } =
  crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const pem = publicKey.export({ type: "spki", format: "pem" });
console.log(pem.split("\n")[0]);

try {
  crypto.publicEncrypt(publicKey, Buffer.alloc(300));
} catch (e) {
  console.log("too big for RSA");
}
