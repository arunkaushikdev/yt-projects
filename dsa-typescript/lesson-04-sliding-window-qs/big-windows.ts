// Subarrays With Big Average
function countWindows(
  nums: number[], k: number, t: number,
): number {
  const need = k * t;
  let total = 0;
  let count = 0;
  for (let r = 0; r < nums.length; r++) {
    const l = r - k + 1;
    total += nums[r];
    if (l > 0) total -= nums[l - 1];
    if (l >= 0 && total >= need) count++;
  }
  const ans = count;
  return ans;
}

export {};
