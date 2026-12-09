const evil = '" onfocus="steal()" autofocus="';
const bad = `<input value="${evil}">`;
const map = { '"': "&quot;", "<": "&lt;", "&": "&amp;" };
const esc = (s) => s.replace(/["<&]/g, (c) => map[c]);
const good = `<input value="${esc(evil)}">`;

console.log(bad);
console.log(good);
