const scores: number[] = [90, 75, 88];

const names: Array<string> = ["Asha", "Ravi"];

const doubled = scores.map((score) => score * 2);

const mixed = [1, "two", 3];

console.log(names, doubled, mixed);

const result: [string, number] = ["Asha", 90];

const [winner, points] = result;
console.log(winner.toUpperCase(), points.toFixed(1));

const size: [width: number, height: number] = [1920, 1080];
console.log(size);
