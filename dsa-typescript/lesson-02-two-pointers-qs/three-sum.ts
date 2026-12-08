// 3Sum
function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const found = new Set<string>();
  for (let i = 0; i < nums.length - 2; i++) {
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s =
        nums[i] + nums[l] + nums[r];
      if (s === 0) {
        found.add(
          `${nums[i]},${nums[l]},${nums[r]}`);
        l++;
        r--;
      } else if (s < 0) l++;
      else r--;
    }
  }
  const ans = [...found]
    .map((t) => t.split(',').map(Number));
  return ans;
}

export {};
