// Product of Array Except Self
function productExceptSelf(
  nums: number[],
): number[] {
  const n = nums.length;
  const answer: number[] = Array(n).fill(1);
  let left = 1, right = 1;
  for (let i = 0; i < n; i++) {
    answer[i] = left;
    left *= nums[i];
  }
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= right;
    right *= nums[i];
  }
  return answer;
}

export {};
