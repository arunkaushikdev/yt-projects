type Priority = "low" | "medium" | "high";
type Status = "todo" | "doing" | "done";

interface Task {
  id: number;
  title: string;
  priority: Priority;
  status: Status;
}

type NewTask = Omit<Task, "id" | "status">;

const tasks: Task[] = [];
let nextId = 1;

function addTask(input: NewTask): Task {
  const task: Task = { id: nextId++, ...input, status: "todo" };
  tasks.push(task);
  return task;
}

function listTasks(): readonly Task[] {
  return tasks;
}

listTasks().push({
  id: 9,
  title: "Sneaky",
  priority: "low",
  status: "todo",
});
