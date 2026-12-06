const config = {
  host: "localhost",
  port: 3000,
};

type Config = typeof config;
const copy: Config = { host: "example.com", port: 80 };
console.log(copy.port);

const wrong: Config = { host: "x", port: "80" };
