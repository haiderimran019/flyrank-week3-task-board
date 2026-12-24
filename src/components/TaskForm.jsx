import { useState } from "react";

const EMPTY = { title: "", notes: "", priority: "medium" };

// App gives this form a new `key` for each task, so it always starts with the right values.
export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task ? { title: task.title, notes: task.notes, priority: task.priority } : EMPTY,
  );

  function handleSubmit(e) {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) return;
    onSave({ ...form, title, notes: form.notes.trim() });
    setForm(EMPTY);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        aria-label="Task title"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        autoFocus={Boolean(task)}
        required
      />
      <input
        aria-label="Notes"
        placeholder="Notes (optional)"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />
      <select
        aria-label="Priority"
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
      >
        <option value="low">Low priority</option>
        <option value="medium">Medium priority</option>
        <option value="high">High priority</option>
      </select>
      <div className="task-form-actions">
        <button type="submit">{task ? "Save changes" : "Add task"}</button>
        {task && (
          <button type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
