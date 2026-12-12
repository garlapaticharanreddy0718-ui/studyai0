
import { useState } from "react";

function EditTaskForm({ task, onUpdateTask, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [subject, setSubject] = useState(task.subject);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || title.trim().length > 30) {
      return;
    }

    const updatedTask = {
      ...task,
      title: title.trim(),
      subject: subject.trim(),
      priority,
      status,
    };

    onUpdateTask(updatedTask);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Edit Task</h3>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Pending">Pending</option>
        <option value="In-Progress">In-Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default EditTaskForm;
