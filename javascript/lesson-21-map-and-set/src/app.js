const seen = new Set();
const user = { id: 1 };
seen.add(user.id);
console.log(seen.has(1));
