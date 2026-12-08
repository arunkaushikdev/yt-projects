// Happy Number
function isHappy(n: number): boolean {
  const step = (x: number): number => {
    let total = 0;
    while (x > 0) {
      total += (x % 10) ** 2;
      x = Math.floor(x / 10);
    }
    return total;
  };
  let slow = n;
  let fast = n;
  do {
    slow = step(slow);
    fast = step(step(fast));
  } while (slow !== fast);
  return slow === 1;
}

export {};
