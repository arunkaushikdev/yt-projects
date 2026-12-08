// Letter Case Permutation
function letterCasePermutation(
  s: string,
): string[] {
  const res: string[] = [];
  const path: string[] = [];
  const dfs = (i: number): void => {
    if (i === s.length) {
      res.push(path.join(''));
      return;
    }
    const lo = s[i].toLowerCase();
    const up = s[i].toUpperCase();
    const options = lo === up ? [lo] : [lo, up];
    for (const c of options) {
      path.push(c);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}

export {};
