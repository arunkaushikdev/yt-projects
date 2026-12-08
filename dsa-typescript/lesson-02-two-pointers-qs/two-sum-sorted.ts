// Two Sum II
function twoSumSorted(
  nums: number[], target: number,
): [number, number] {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const total = nums[l] + nums[r];
    if (total === target) {
      return [l, r];
    }
    if (total > target) {
      r--;
    } else {
      l++;
    }
  }
  return [-1, -1];
}

export {};
