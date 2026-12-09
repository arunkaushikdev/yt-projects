const orders = {
  1: { owner: "asha", item: "laptop" },
  2: { owner: "ravi", item: "phone" },
};
const tokens = { "tok-asha": "asha", "tok-ravi": "ravi" };

function getOrder(token, id) {
  const me = tokens[token];
  if (!me) return "401 login first";
  const order = orders[id];
  if (!order || order.owner !== me) return "404 not found";
  return JSON.stringify(order);
}

for (let id = 1; id <= 3; id++) {
  console.log(id, getOrder("tok-asha", id));
}
