const user = { name: "Asha", address: { city: "Pune" } };
const clone = structuredClone(user);
clone.address.city = "Delhi";
console.log(user.address.city);
