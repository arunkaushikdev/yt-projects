// Find First and Last Position
function searchRange(
  nums: number[], target: number,
): [number, number] {
  let first = -1, last = -1;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (nums[mid] === target) {
      first = mid;
      r = mid - 1;
    } else if (nums[mid] < target) l = mid + 1;
    else r = mid - 1;
  }
  l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (nums[mid] === target) {
      last = mid;
      l = mid + 1;
    } else if (nums[mid] < target) l = mid + 1;
    else r = mid - 1;
  }
  return [first, last];
}

export {};
