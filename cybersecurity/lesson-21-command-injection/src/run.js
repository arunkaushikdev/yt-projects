const valid = (n) => /^[A-Za-z ]{1,20}$/.test(n);

console.log(valid("Asha Rao"));
console.log(valid("Asha && echo HACKED"));
console.log(valid("Asha; rm -rf /"));
