// Reverse a String
function reverseString(s: string): string {
  if (s.length <= 1) {
    return s;
  }
  const rest = reverseString(s.slice(1));
  const result = rest + s[0];
  return result;
}

export {};
