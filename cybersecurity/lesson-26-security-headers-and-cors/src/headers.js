const ALLOWED = ["https://app.mysite.com"];

const bad = (origin) => ({
  "access-control-allow-origin": origin,
  "access-control-allow-credentials": "true",
});
const good = (origin) => ALLOWED.includes(origin)
  ? { "access-control-allow-origin": origin }
  : {};

const sites = ["https://app.mysite.com", "https://evil.example"];
for (const o of sites) {
  console.log("bad ", o, Object.keys(bad(o)).length);
  console.log("good", o, Object.keys(good(o)).length);
}
