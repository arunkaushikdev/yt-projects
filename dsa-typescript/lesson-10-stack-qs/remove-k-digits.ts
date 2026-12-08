// Remove K Digits
function removeKdigits(
  num: string, k: number,
): string {
  const stack: string[] = [];
  const top = () => stack[stack.length - 1];
  for (const d of num) {
    while (k > 0 && top() > d) {
      stack.pop();
      k--;
    }
    stack.push(d);
  }
  if (k) stack.length -= k;
  const ans = stack.join('')
    .replace(/^0+/, '');
  return ans || '0';
}

export {};
