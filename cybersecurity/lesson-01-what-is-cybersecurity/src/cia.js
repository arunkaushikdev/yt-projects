const accounts = { asha: 500, ravi: 120 };

function getBalance(user, asker) {
  if (user !== asker) throw new Error("not allowed");
  return accounts[user];
}

try {
  getBalance("asha", "ravi");
} catch (e) {
  console.log("Blocked:", e.message);
}
console.log("Asha sees:", getBalance("asha", "asha"));
