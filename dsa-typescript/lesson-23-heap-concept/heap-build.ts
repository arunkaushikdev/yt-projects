// Heap Explained with Animation: Min-Heap Push and Bubble Up (TypeScript)
function buildHeap(nums: number[]): number[] {
  const heap: number[] = [];
  for (const x of nums) {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  }
  return heap;
}

export {};
