import http from "node:http";

const TOKEN = "k29fa81c";
const bal = { asha: 1000, attacker: 0 };
const server = http.createServer((req, res) => {
  const q = new URL(req.url, "http://x").searchParams;
  if (req.headers.cookie !== "sid=abc") return res.end("login");
  if (q.get("csrf") !== TOKEN) return res.end("403 bad token");
  bal.asha -= +q.get("amount");
  res.end(JSON.stringify(bal));
});
server.listen(3000);

const base = "http://localhost:3000/transfer?amount=900";
const h = { method: "POST", headers: { cookie: "sid=abc" } };
const call = async (u) => (await fetch(u, h)).text();
console.log(await call(base));
console.log(await call(base + "&csrf=" + TOKEN));
process.exit();
