function getTotal(price: number, quantity: number): number {
  return price + price * (quantity - 1);
}

const priceFromInput = "100";
const price = Number(priceFromInput);

console.log("Total:", getTotal(price, 3));

const user = { name: "Asha", city: "Pune" };

console.log("Hello", user.name);
