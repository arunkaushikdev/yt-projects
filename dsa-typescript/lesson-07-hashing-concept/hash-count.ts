// Hash Map Explained: Find Things in O(1) with Map (TypeScript)
function countItems(items: number[]) {
  const counts = new Map<number, number>();
  for (const x of items) {
    counts.set(x, (counts.get(x) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0]);
}

export {};
