const tasks = [];
for (let i = 1; i <= 3; i++) {
  tasks.push(() => console.log(i));
}
tasks.forEach((task) => task());
