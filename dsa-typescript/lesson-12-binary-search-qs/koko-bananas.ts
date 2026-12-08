// Koko Eating Bananas
function minEatingSpeed(
  piles: number[], h: number,
): number {
  let l = 1, r = Math.max(...piles);
  while (l < r) {
    const mid = Math.floor((l + r) / 2);
    const hours = piles.reduce(
      (t, p) => t + Math.ceil(p / mid), 0);
    if (hours <= h) r = mid;
    else l = mid + 1;
  }
  return l;
}

export {};
