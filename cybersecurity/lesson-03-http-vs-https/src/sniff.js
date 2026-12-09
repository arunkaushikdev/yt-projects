import https from "node:https";
import { startSpy, seen } from "./spy.js";
import { key, cert } from "./cert.js";

const app = https.createServer({ key, cert }, (q, r) => r.end());
app.listen(3001);
startSpy(3000, 3001);

const opts = { port: 3000, method: "POST", ca: cert };
https.request({ ...opts, servername: "localhost" }, (res) => {
  res.resume().on("end", () => {
    console.log("SPY got bytes:", seen.length > 0);
    console.log("SPY saw password:", seen.includes("secret123"));
    process.exit();
  });
}).end("user=asha&password=secret123");
