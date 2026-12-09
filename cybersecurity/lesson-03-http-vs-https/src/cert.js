import { execFileSync } from "node:child_process";
import fs from "node:fs";

execFileSync("openssl", [
  "req", "-x509", "-newkey", "ec", "-nodes", "-days", "1",
  "-pkeyopt", "ec_paramgen_curve:prime256v1",
  "-keyout", "key.pem", "-out", "cert.pem",
  "-subj", "/CN=localhost",
  "-addext", "subjectAltName=DNS:localhost",
], { stdio: "ignore" });

export const key = fs.readFileSync("key.pem");
export const cert = fs.readFileSync("cert.pem");
