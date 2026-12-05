const form = document.querySelector("#form");
const task = document.querySelector("#task");
const list = document.querySelector("#list");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = task.value.trim();
  if (!text) return console.log("Type a task first");
  const li = document.createElement("li");
  li.textContent = text;
  list.append(li);
});
