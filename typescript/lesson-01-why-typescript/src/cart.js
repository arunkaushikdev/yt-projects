function getTotal(price, quantity) {
  return price + price * (quantity - 1);
}

const priceFromInput = "100";

console.log("Total:", getTotal(priceFromInput, 3));

const user = { name: "Asha", city: "Pune" };

console.log("Hello", user.nmae);
