import { useState } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(newTask) {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  return (
    <div>
      <Header />

      <main>
        <h2>My Tasks</h2>

        <AddTaskForm onAddTask={addTask} />

        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
