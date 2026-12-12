
import { useState } from "react";

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");

  const [errors, setErrors] = useState({
    title: "",
    subject: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {
      title: "",
      subject: "",
    };

    // Validate title
    if (!title.trim()) {
      newErrors.title = "Task title is required";
    } else if (title.trim().length > 30) {
      newErrors.title = "Title must not exceed 30 characters";
    }

    // Validate subject
    if (!subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    setErrors(newErrors);

    // Stop if validation fails
    if (newErrors.title || newErrors.subject) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      priority,
      status: "Pending",
    };

    onAddTask(newTask);

    setTitle("");
    setSubject("");
    setPriority("medium");
    setErrors({ title: "", subject: "" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      {errors.title && <p className="error">{errors.title}</p>}

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      {errors.subject && <p className="error">{errors.subject}</p>}

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTaskForm;
