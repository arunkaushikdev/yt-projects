// Subarray Sums Divisible by K
function subarraysDivByK(
  nums: number[], k: number,
): number {
  const seen = new Map<number, number>([[0, 1]]);
  let total = 0, count = 0;
  for (const x of nums) {
    total += x;
    const r = ((total % k) + k) % k;
    count += seen.get(r) ?? 0;
    seen.set(r, (seen.get(r) ?? 0) + 1);
  }
  return count;
}

export {};
