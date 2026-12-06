type ToArray<T> = T extends unknown ? T[] : never;

type Both = ToArray<string | number>;

const x: Both = ["a", "b"];
const y: Both = [1, 2];
console.log(x, y);

const z: Both = ["a", 1];
