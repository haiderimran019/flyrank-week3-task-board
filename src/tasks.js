// The rules of the board, kept apart from React so they can be tested on their own.

export const COLUMNS = [
  { status: "todo", title: "To Do" },
  { status: "doing", title: "In Progress" },
  { status: "done", title: "Done" },
];

export const PRIORITY_LABEL = { low: "Low", medium: "Medium", high: "High" };

export function nextColumn(status) {
  const index = COLUMNS.findIndex((col) => col.status === status);
  return COLUMNS[(index + 1) % COLUMNS.length];
}

// Only the edited fields change, so a task moved while it is being edited stays moved.
export function updateTask(tasks, id, fields) {
  return tasks.map((t) => (t.id === id ? { ...t, ...fields } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

// Puts a deleted task back where it was.
export function restoreTask(tasks, task, index) {
  if (tasks.some((t) => t.id === task.id)) return tasks;
  return [...tasks.slice(0, index), task, ...tasks.slice(index)];
}

export function filterTasks(tasks, query, priority) {
  const text = query.trim().toLowerCase();
  return tasks.filter(
    (t) => t.title.toLowerCase().includes(text) && (priority === "all" || t.priority === priority),
  );
}

// Saved data can be old or edited by hand. Returns null when it is not a task list,
// and otherwise keeps only the tasks the board can show.
export function cleanTasks(stored) {
  if (!Array.isArray(stored)) return null;
  const seen = new Set();
  const clean = [];
  for (const t of stored) {
    if (!t || typeof t.id !== "string" || typeof t.title !== "string") continue;
    if (seen.has(t.id) || !COLUMNS.some((col) => col.status === t.status)) continue;
    seen.add(t.id);
    clean.push({
      id: t.id,
      title: t.title,
      notes: typeof t.notes === "string" ? t.notes : "",
      priority: Object.hasOwn(PRIORITY_LABEL, t.priority) ? t.priority : "medium",
      status: t.status,
    });
  }
  return clean;
}
