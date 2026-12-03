type Direction = "up" | "down" | "left" | "right";

function move(to: Direction): string {
  return `Moving ${to}`;
}

console.log(move("left"));
