// Largest Number
function largestNumber(nums: number[]): string {
  const s = nums.map(String);
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length - 1 - i; j++) {
      const worse =
        s[j] + s[j + 1] < s[j + 1] + s[j];
      if (worse) {
        [s[j], s[j + 1]] = [s[j + 1], s[j]];
      }
    }
  }
  const result = s.join('');
  return result.replace(/^0+/, '') || '0';
}

export {};
