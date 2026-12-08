// Binary Search Explained with Animation: Find Anything in O(log n) (TypeScript)
function binarySearch(
  arr: number[], target: number,
): number {
  let l = 0, r = arr.length - 1;
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (arr[mid] === target) {
      return mid;
    }
    if (arr[mid] < target) l = mid + 1;
    else r = mid - 1;
  }
  return -1;
}

export {};
