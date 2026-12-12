function StatsBar({ tasks }) {
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In-Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <h3>{totalTasks}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{pendingTasks}</h3>
        <p>Pending</p>
      </div>

      <div className="stat-card">
        <h3>{inProgressTasks}</h3>
        <p>In Progress</p>
      </div>

      <div className="stat-card">
        <h3>{completedTasks}</h3>
        <p>Completed</p>
      </div>
    </div>
  );
}

export default StatsBar;
