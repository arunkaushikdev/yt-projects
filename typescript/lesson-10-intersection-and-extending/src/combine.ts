interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

function describe(a: Animal): string {
  return `This is ${a.name}`;
}

const tommy: Dog = { name: "Tommy", breed: "Indie" };
console.log(describe(tommy));
