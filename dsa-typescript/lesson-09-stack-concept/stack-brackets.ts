// Stack Explained with Animation: Push, Pop and Matching Brackets (TypeScript)
function isBalanced(s: string): boolean {
  const stack: string[] = [];
  const pairs: Record<string, string> = {
    ')': '(', ']': '[', '}': '{',
  };
  for (const ch of s) {
    if (ch in pairs) {
      const top = stack.pop();
      if (top !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  const ok = stack.length === 0;
  return ok;
}

export {};
