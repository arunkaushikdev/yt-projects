const NEED = [
  "content-security-policy", "strict-transport-security",
  "x-content-type-options", "x-frame-options", "referrer-policy",
];

export async function report(url) {
  const r = await fetch(url);
  for (const h of NEED) {
    console.log(r.headers.has(h) ? "OK     " : "MISSING", h);
  }
}
