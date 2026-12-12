
function TaskCard({ task, onEdit }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>Subject: {task.subject}</p>

      <span className={`priority ${task.priority}`}>
        {task.priority}
      </span>

      <p>Status: {task.status}</p>
      <button onClick={() => {
        console.log("Edit button clicked", task);
        onEdit(task);
        }}>
        Edit
        </button>
      {/* <button onClick={() => onEdit(task)}>
        Edit
      </button> */}
    </div>
  );
}

export default TaskCard;
