import crypto from "node:crypto";

const key = crypto.scryptSync("demo passphrase", "demo-salt", 32);

export function encrypt(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([c.update(text), c.final()]);
  return { iv, data, tag: c.getAuthTag() };
}

export function decrypt({ iv, data, tag }) {
  const d = crypto.createDecipheriv("aes-256-gcm", key, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(data), d.final()]).toString();
}
