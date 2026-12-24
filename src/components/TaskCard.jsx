import { PRIORITY_LABEL, nextColumn } from "../tasks.js";

export default function TaskCard({ task, onMove, onDelete, onEdit }) {
  const next = nextColumn(task.status);
  const priority = `${PRIORITY_LABEL[task.priority]} priority`;

  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-card-top">
        <span className={`priority-dot priority-${task.priority}`} role="img" aria-label={priority} title={priority} />
        <h3>{task.title}</h3>
      </div>
      {task.notes && <p className="task-notes">{task.notes}</p>}
      <div className="task-card-actions">
        <button onClick={() => onMove(task.id, next.status)}>Move to {next.title}</button>
        <button onClick={() => onEdit(task.id)}>Edit</button>
        <button className="danger" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
