import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";

function TaskDetail() {
  const { id } = useParams();
  const { tasks } = useContext(TaskContext);

  const task = tasks.find((task) => String(task.id) === id);

  if (!task) {
    return (
      <main>
        <h2>Task Not Found</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </main>
    );
  }

  return (
    <main>
      <h2>Task Details</h2>

      <div className="task-detail">
        <h3>{task.title}</h3>
        <p><strong>Subject:</strong> {task.subject}</p>
        <p><strong>Status:</strong> {task.status}</p>
        <p><strong>Priority:</strong> {task.priority}</p>
        <p><strong>Due Date:</strong> {task.dueDate}</p>

        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </main>
  );
}

export default TaskDetail;
