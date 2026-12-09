import crypto from "node:crypto";
import { sign, decode, enc, mac } from "./jwt.js";

function verify(t, secret) {
  const [h, b, s] = t.split(".");
  const good = Buffer.from(mac(h + "." + b, secret));
  const got = Buffer.from(s ?? "");
  if (got.length !== good.length) return null;
  if (!crypto.timingSafeEqual(good, got)) return null;
  const p = decode(t);
  return p.exp > Date.now() / 1000 ? p : null;
}

const exp = Math.floor(Date.now() / 1000);
const ok = sign({ user: "asha", exp: exp + 60 }, "s3cret-key");
const old = sign({ user: "asha", exp: exp - 60 }, "s3cret-key");
const evil = enc({ role: "admin", exp: exp + 60 });
const none = enc({ alg: "none" }) + "." + evil + ".";

console.log(verify(ok, "s3cret-key")?.user);
console.log(verify(old, "s3cret-key"));
console.log(verify(none, "s3cret-key"));
