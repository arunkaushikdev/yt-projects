export const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  "&#" + c.charCodeAt(0) + ";");

const tries = new Map();
export function limited(ip) {
  tries.set(ip, (tries.get(ip) ?? 0) + 1);
  return tries.get(ip) > 3;
}

export const HEADERS = {
  "content-security-policy": "default-src 'self'",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
};
