const player = { items: null };
const p1 = Object.create(player);
const p2 = Object.create(player);
p1.items = ["sword"];
p2.items = [];
console.log(p1.items, p2.items);
