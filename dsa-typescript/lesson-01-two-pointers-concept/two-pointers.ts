// Two Pointers in TypeScript Explained with Animation
function twoSum(
  arr: number[], target: number,
): [number, number] {
  let l = 0;
  let r = arr.length - 1;
  while (l < r) {
    const sum = arr[l] + arr[r];
    if (sum === target) {
      return [l, r];
    }
    if (sum > target) {
      r--;
    } else {
      l++;
    }
  }
  return [-1, -1];
}

export {};
