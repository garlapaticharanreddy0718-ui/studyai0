import { memo } from "react";
import { Link } from "react-router-dom";
function TaskCard({ task, onEdit }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>Subject: {task.subject}</p>

      <span className={`priority ${task.priority}`}>
        {task.priority}
      </span>

      <p>Status: {task.status}</p>
      <div className="task-actions">
        <Link to={`/tasks/${task.id}`}>View Details</Link>
        <button onClick={() => onEdit(task)}>Edit</button>
      </div>
    </div>
  );
}
export default memo(TaskCard);
