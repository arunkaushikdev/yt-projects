import { server } from "./app.js";
server.listen(3000);

const url = "http://localhost:3000";
const get = async (path, ip = "1.1.1.1") => {
  const h = { headers: { "x-ip": ip } };
  return (await fetch(url + path, h)).text();
};
const L = (n, p) => `/?name=${encodeURIComponent(n)}&pw=${p}`;
const say = async (tag, path, ip) =>
  console.log(tag, await get(path, ip));

await say("XSS   :", "/search?q=%3Cb%3Ehi%3C/b%3E");
await say("SQLi  :", L("admin' --", "x"), "2.2.2.2");
for (let i = 0; i < 5; i++) {
  await get(L("asha", "g" + i), "3.3.3.3");
}
await say("Brute :", L("asha", "g9"), "3.3.3.3");
await say("Real  :", L("asha", "pw-1"), "4.4.4.4");
process.exit();
