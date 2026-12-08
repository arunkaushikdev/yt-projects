// Asteroid Collision
function asteroidCollision(
  asteroids: number[],
): number[] {
  const stack: number[] = [];
  const top = () => stack[stack.length - 1];
  for (const a of asteroids) {
    let alive = true;
    while (alive && a < 0 && top() > 0) {
      if (top() < -a) {
        stack.pop();
      } else if (top() === -a) {
        stack.pop();
        alive = false;
      } else {
        alive = false;
      }
    }
    if (alive) {
      stack.push(a);
    }
  }
  return stack;
}

export {};
