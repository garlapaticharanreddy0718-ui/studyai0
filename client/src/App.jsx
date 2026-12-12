import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import EditTaskForm from "./components/EditTaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    setIsLoaded(true);
  }, []);

  // Save tasks whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  function addTask(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function updateTask(updatedTask) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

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

        <AddTaskForm onAddTask={addTask} />
        <SearchBar onSearch={setSearchQuery} />
        <FilterTabs
          activeFilter={filterStatus}
          onFilterChange={setFilterStatus}
        />
        {editingTask && (
          <EditTaskForm
            task={editingTask}
            onUpdateTask={updateTask}
            onCancel={() => setEditingTask(null)}
          />
        )}
        <TaskList
        tasks={filteredTasks}
        onEdit={setEditingTask}
      />
      </main>
    </div>
  );
}

export default App;
