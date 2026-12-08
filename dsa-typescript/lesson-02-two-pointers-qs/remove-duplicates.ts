// Remove Duplicates
function removeDuplicates(nums: number[]): number {
  let l = 0;
  for (let r = 1; r < nums.length; r++) {
    if (nums[r] === nums[l]) {
      continue;
    }
    l++;
    nums[l] = nums[r];
  }
  const ans = l + 1;
  return ans;
}

export {};
