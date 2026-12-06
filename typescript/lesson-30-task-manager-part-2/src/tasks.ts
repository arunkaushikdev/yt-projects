type Priority = "low" | "medium" | "high";
type Status = "todo" | "doing" | "done";

interface Task {
  id: number;
  title: string;
  priority: Priority;
  status: Status;
}

const tasks: Task[] = [
  { id: 1, title: "Plan", priority: "high", status: "done" },
  { id: 2, title: "Build", priority: "high", status: "doing" },
  { id: 3, title: "Test", priority: "medium", status: "todo" },
  { id: 4, title: "Ship", priority: "low", status: "todo" },
];

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "number" &&
    typeof v.title === "string" &&
    ["low", "medium", "high"].includes(v.priority as string) &&
    ["todo", "doing", "done"].includes(v.status as string)
  );
}

function save(items: readonly Task[]): string {
  return JSON.stringify(items);
}

function load(json: string): Task[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data) || !data.every(isTask)) {
    throw new Error("Saved data is not a valid task list");
  }
  return data;
}

try {
  load('[{"id":"1"}]');
} catch (e) {
  if (e instanceof Error) console.log(e.message);
}
