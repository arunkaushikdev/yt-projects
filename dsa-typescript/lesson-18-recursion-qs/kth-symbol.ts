// K-th Symbol in Grammar
function kthGrammar(n: number, k: number): number {
  if (n === 1) {
    return 0;
  }
  const parent =
    kthGrammar(n - 1, Math.ceil(k / 2));
  const result =
    k % 2 === 1 ? parent : 1 - parent;
  return result;
}

export {};
