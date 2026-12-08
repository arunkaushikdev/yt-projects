// Recursion Explained with Animation: Base Case and Call Stack (TypeScript)
function factorial(n: number): number {
  if (n <= 1) {
    return 1;
  }
  const rest = factorial(n - 1);
  const result = n * rest;
  return result;
}

export {};
