const ROOT = "/app/public";
const evil = "/app/public-old/passwords.txt";

console.log("without separator:", evil.startsWith(ROOT));
console.log("with separator:", evil.startsWith(ROOT + "/"));
