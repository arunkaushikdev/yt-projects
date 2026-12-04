let total = 0;
try {
  total = priceList.length;
} catch (error) {
  console.log(error.message);
}
console.log("Total:", total);
