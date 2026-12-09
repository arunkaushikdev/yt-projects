import crypto from "node:crypto";

export const enc = (o) =>
  Buffer.from(JSON.stringify(o)).toString("base64url");

export const mac = (data, secret) => crypto
  .createHmac("sha256", secret).update(data).digest("base64url");

export function sign(payload, secret) {
  const body = enc({ alg: "HS256" }) + "." + enc(payload);
  return body + "." + mac(body, secret);
}

export const decode = (t) =>
  JSON.parse(Buffer.from(t.split(".")[1], "base64url"));
