// Max Consecutive Ones III
function longestOnes(
  nums: number[], k: number,
): number {
  let l = 0, zeros = 0, best = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === 0) zeros++;
    while (zeros > k) {
      if (nums[l] === 0) zeros--;
      l++;
    }
    best = Math.max(best, r - l + 1);
  }
  const ans = best;
  return ans;
}

export {};
