import { useMemo, useState } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import { COLUMNS, cleanTasks, filterTasks, removeTask, restoreTask, updateTask } from "./tasks.js";
import Column from "./components/Column.jsx";
import TaskForm from "./components/TaskForm.jsx";
import "./App.css";

const SEED_TASKS = [
  { id: crypto.randomUUID(), title: "Set up project structure", notes: "Vite + React", priority: "low", status: "done" },
  { id: crypto.randomUUID(), title: "Design task board layout", notes: "Three columns, card UI", priority: "medium", status: "doing" },
  { id: crypto.randomUUID(), title: "Add search and filtering", notes: "", priority: "high", status: "todo" },
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage("task-board-tasks", SEED_TASKS, cleanTasks);
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [lastDeleted, setLastDeleted] = useState(null);

  const editingTask = tasks.find((t) => t.id === editingId);
  const isFiltering = query.trim() !== "" || priorityFilter !== "all";
  const filteredTasks = useMemo(
    () => filterTasks(tasks, query, priorityFilter),
    [tasks, query, priorityFilter],
  );

  function handleSave(fields) {
    if (editingTask) {
      setTasks((prev) => updateTask(prev, editingId, fields));
      setEditingId(null);
    } else {
      setTasks((prev) => [...prev, { ...fields, id: crypto.randomUUID(), status: "todo" }]);
    }
  }

  function handleMove(id, status) {
    setTasks((prev) => updateTask(prev, id, { status }));
  }

  function handleDelete(id) {
    const index = tasks.findIndex((t) => t.id === id);
    setLastDeleted({ task: tasks[index], index });
    setTasks((prev) => removeTask(prev, id));
    if (id === editingId) setEditingId(null);
  }

  function handleUndo() {
    setTasks((prev) => restoreTask(prev, lastDeleted.task, lastDeleted.index));
    setLastDeleted(null);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Board</h1>
        <p className="subtitle">A small React + AI-assisted build for FlyRank Week 3</p>
      </header>

      <TaskForm
        key={editingTask ? editingTask.id : "new"}
        task={editingTask}
        onSave={handleSave}
        onCancel={() => setEditingId(null)}
      />

      <div className="toolbar">
        <input
          className="search"
          aria-label="Search tasks by title"
          placeholder="Search tasks..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <main className="board">
        {COLUMNS.map((col) => (
          <Column
            key={col.status}
            title={col.title}
            emptyText={isFiltering ? "No matching tasks" : "Nothing here"}
            tasks={filteredTasks.filter((t) => t.status === col.status)}
            onMove={handleMove}
            onDelete={handleDelete}
            onEdit={setEditingId}
          />
        ))}
      </main>

      <div className="undo-area" role="status">
        {lastDeleted && (
          <div className="undo-bar">
            <span className="undo-text">Deleted "{lastDeleted.task.title}"</span>
            <button onClick={handleUndo}>Undo</button>
            <button className="quiet" onClick={() => setLastDeleted(null)}>Dismiss</button>
          </div>
        )}
      </div>
    </div>
  );
}
