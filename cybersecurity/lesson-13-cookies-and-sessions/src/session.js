import http from "node:http";
import crypto from "node:crypto";

const server = http.createServer((req, res) => {
  const sid = crypto.randomBytes(16).toString("hex");
  res.setHeader("Set-Cookie",
    `sid=${sid}; HttpOnly; Secure; SameSite=Lax; Max-Age=3600`);
  res.end("logged in");
});
server.listen(3000);

const r = await fetch("http://localhost:3000");
const c = r.headers.get("set-cookie");
console.log(c.replace(/sid=\w+/, "sid=<random>"));
process.exit();
