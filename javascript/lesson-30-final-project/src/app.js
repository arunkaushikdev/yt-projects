const list = document.querySelector("#list");
const count = document.querySelector("#count");
let tasks = JSON.parse(localStorage.getItem("tasks") ?? "[]");

function render() {
  list.replaceChildren(...tasks.map((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.className = "done";
    return li;
  }));
  count.textContent = tasks.length + " tasks";
}
render();

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#task");
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  save();
});

list.addEventListener("click", (event) => {
  const index = [...list.children].indexOf(event.target);
  if (index < 0) return;
  tasks[index].done = !tasks[index].done;
  save();
});
