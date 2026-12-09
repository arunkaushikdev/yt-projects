function total(price, qty) {
  const n = Number(qty);
  if (!Number.isInteger(n) || n < 1 || n > 10) {
    return "Invalid quantity";
  }
  return price * n;
}

console.log(total(500, "2"));
console.log(total(500, "-5"));
console.log(total(500, "abc"));
