const users = { asha: "pw1" };

function bad(name, pw) {
  if (!(name in users)) return "no such user";
  return users[name] === pw ? "ok" : "wrong password";
}
function good(name, pw) {
  return users[name] === pw ? "ok" : "invalid user or password";
}
console.log(bad("ravi", "x"), "|", bad("asha", "x"));
console.log(good("ravi", "x"), "|", good("asha", "x"));
