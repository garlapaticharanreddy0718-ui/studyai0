import { useParams } from "react-router-dom";

function TaskDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>Task Details</h1>

      <p>Task ID: {id}</p>

      <p>Details of the selected task will appear here.</p>
    </div>
  );
}

export default TaskDetail;