import http from "node:http";
import { esc, limited, HEADERS } from "./guard.js";
import { login } from "./db.js";

export const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  const q = u.searchParams;
  const ip = req.headers["x-ip"] ?? "1.1.1.1";
  for (const k in HEADERS) res.setHeader(k, HEADERS[k]);
  if (u.pathname === "/search") return res.end(esc(q.get("q")));
  if (limited(ip)) return res.writeHead(429).end("slow down");
  const who = login(q.get("name"), q.get("pw"));
  res.end(who ? "welcome " + who : "invalid user or password");
});
