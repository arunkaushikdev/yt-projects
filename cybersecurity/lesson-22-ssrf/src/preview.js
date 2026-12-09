const isPrivate = (ip) =>
  /^(127\.|10\.|192\.168\.|169\.254\.)/.test(ip);

console.log(isPrivate("127.0.0.1"));
console.log(isPrivate("169.254.169.254"));
console.log(isPrivate("93.184.216.34"));
