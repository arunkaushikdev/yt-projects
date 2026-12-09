import { logs } from "./logs.js";

const rules = {
  "SQL injection": /('|\bOR\b|UNION|--)/i,
  "path traversal": /\.\.\//,
};
for (const line of logs) {
  const path = decodeURIComponent(line.split(" ")[2]);
  for (const [name, re] of Object.entries(rules)) {
    if (re.test(path)) console.log(name, "->", path);
  }
}
