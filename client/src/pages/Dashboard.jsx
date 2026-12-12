
import { useContext, useState, useEffect } from "react";
import Header from "../components/Header";
import AddTaskForm from "../components/AddTaskForm";
import EditTaskForm from "../components/EditTaskForm";
import TaskList from "../components/TaskList";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";

import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import StatsBar from "../components/StatsBar";

import { TaskContext } from "../context/TaskContext";
import { getTasks } from "../services/taskService";
import useFetch from "../hooks/useFetch";

function Dashboard() {
  const {
    tasks,
    setTasks,
    addTask,
    updateTask,
    filterStatus,
    setFilterStatus,
  } = useContext(TaskContext);

  const { data, loading, error } = useFetch(getTasks);

  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (data) {
      setTasks(data);
    }
  }, [data, setTasks]);

  function handleUpdateTask(updatedTask) {
    updateTask(updatedTask);
    setEditingTask(null);
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <Header />

      <main>
        <h2>My Tasks</h2>

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            <StatsBar tasks={tasks} />

            <AddTaskForm onAddTask={addTask} />

            <SearchBar onSearch={setSearchQuery} />

            <FilterTabs
              activeFilter={filterStatus}
              onFilterChange={setFilterStatus}
            />

            {editingTask && (
              <EditTaskForm
                task={editingTask}
                onUpdateTask={handleUpdateTask}
                onCancel={() => setEditingTask(null)}
              />
            )}

            {filteredTasks.length === 0 ? (
              <EmptyState />
            ) : (
              <TaskList
                tasks={filteredTasks}
                onEdit={setEditingTask}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
