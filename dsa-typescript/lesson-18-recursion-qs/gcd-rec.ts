// Greatest Common Divisor
function gcd(a: number, b: number): number {
  if (b === 0) {
    return a;
  }
  const result = gcd(b, a % b);
  return result;
}

export {};
