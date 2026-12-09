import tls from "node:tls";
import { key, cert } from "./cert.js";

const opts = { key, cert };
tls.createServer(opts, (s) => s.end("hello")).listen(3000);

const connect = (opts) => new Promise((done) => {
  const s = tls.connect({ port: 3000, ...opts });
  s.on("secureConnect", () => {
    done(s.getProtocol() + " " + s.getCipher().name);
  });
  s.on("error", (e) => done("FAILED: " + e.code));
});

console.log(await connect({ servername: "localhost" }));
console.log(await connect({ ca: cert, servername: "localhost" }));
console.log(await connect({ ca: cert, servername: "evil.com" }));
process.exit();
