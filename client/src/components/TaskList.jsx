import TaskCard from "./TaskCard";

function TaskList({ tasks, onEdit }) {
    console.log("TaskList onEdit:", typeof onEdit);

  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
