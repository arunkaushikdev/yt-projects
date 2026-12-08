// Valid Anagram
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const counts: Record<string, number> = {};
  for (const c of s) {
    counts[c] = (counts[c] ?? 0) + 1;
  }
  for (const c of t) {
    counts[c] = (counts[c] ?? 0) - 1;
    if (counts[c] < 0) return false;
  }
  return true;
}

export {};
