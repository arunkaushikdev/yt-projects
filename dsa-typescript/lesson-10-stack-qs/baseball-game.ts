// Baseball Game
function calPoints(ops: string[]): number {
  const stack: number[] = [];
  const top = (i = 1) => stack[stack.length - i];
  for (const op of ops) {
    if (op === 'C') {
      stack.pop();
    } else if (op === 'D') {
      stack.push(2 * top());
    } else if (op === '+') {
      stack.push(top() + top(2));
    } else {
      stack.push(Number(op));
    }
  }
  return stack.reduce((a, b) => a + b, 0);
}

export {};
