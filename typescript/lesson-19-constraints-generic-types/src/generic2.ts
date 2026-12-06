type Result<T = string> = { data: T };

const a: Result = { data: "ok" };
const b: Result<number> = { data: 7 };
console.log(a.data, b.data);
