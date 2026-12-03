function total(price: number, qty: number): number {
  return price * qty;
}

const half = (value: number): number => value / 2;

console.log(total(120, 3), half(90));

function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

function tax(amount: number, rate = 18): number {
  return (amount * rate) / 100;
}

function sum(...values: number[]): number {
  return values.reduce((acc, v) => acc + v, 0);
}

console.log(greet("Asha"), "|", greet("Asha", "Dr."));
console.log(tax(200), tax(200, 5), sum(1, 2, 3, 4));
