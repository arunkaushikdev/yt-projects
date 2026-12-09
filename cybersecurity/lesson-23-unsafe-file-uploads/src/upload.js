import { save, PNG } from "./save.js";

const real = Buffer.concat([PNG, Buffer.alloc(20)]);

console.log(save("me.png", real));
console.log(save("page.html", real));
console.log(save("fake.png", Buffer.from("hello")));
console.log(save("../evil.png", Buffer.alloc(5000)));
