import { distance } from "./distance.js";

const popular = ["express", "lodash", "react"];

function check(name) {
  for (const p of popular) {
    const d = distance(name, p);
    if (d > 0 && d <= 2) return `${name}: looks like ${p}!`;
  }
  return `${name}: ok`;
}
console.log(check("expresss"));
console.log(check("lodahs"));
console.log(check("express"));
console.log(check("my-own-lib"));
