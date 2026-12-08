// Fruit Into Baskets
function totalFruit(fruits: number[]): number {
  const bag = new Map<number, number>();
  let l = 0, best = 0;
  for (let r = 0; r < fruits.length; r++) {
    const f = fruits[r];
    bag.set(f, (bag.get(f) ?? 0) + 1);
    while (bag.size > 2) {
      const out = fruits[l];
      bag.set(out, bag.get(out)! - 1);
      if (bag.get(out) === 0) bag.delete(out);
      l++;
    }
    best = Math.max(best, r - l + 1);
  }
  const ans = best;
  return ans;
}

export {};
