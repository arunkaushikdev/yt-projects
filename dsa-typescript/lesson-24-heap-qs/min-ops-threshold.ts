// Minimum Operations to Exceed Threshold
class MinHeap {
  items: number[] = [];
  size() { return this.items.length; }
  peek() { return this.items[0]; }
  push(x: number) { const a = this.items; a.push(x); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p] <= a[i]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop(): number { const a = this.items; const top = a[0]; const last = a.pop()!; if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; }
}

function minOperations(
  nums: number[], k: number,
): number {
  const heap = new MinHeap();
  for (const x of nums) heap.push(x);
  let ops = 0;
  while (heap.peek() < k) {
    const x = heap.pop();
    const y = heap.pop();
    heap.push(x * 2 + y);
    ops++;
  }
  return ops;
}

export {};
