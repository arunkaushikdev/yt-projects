const real = new URL("https://apple.com");
const fake = new URL("https://аpple.com");
console.log(real.hostname);
console.log(fake.hostname);
console.log(fake.hostname.startsWith("xn--"));
