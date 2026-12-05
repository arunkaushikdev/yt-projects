const wait = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), 100));
wait(5)
  .then((n) => {
    return n * 2;
  })
  .then((n) => console.log(n));
