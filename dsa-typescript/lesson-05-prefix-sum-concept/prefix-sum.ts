// Prefix Sum in TypeScript Explained with Animation
function rangeSums(
  arr: number[],
  queries: [number, number][],
): number[] {
  const pre: number[] = [0];
  for (let i = 0; i < arr.length; i++) {
    pre.push(pre[i] + arr[i]);
  }
  const answers: number[] = [];
  for (const [l, r] of queries) {
    answers.push(pre[r + 1] - pre[l]);
  }
  return answers;
}

export {};
