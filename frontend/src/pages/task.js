import React, { useEffect, useState } from "react";
import axios from "axios";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get(`/api/tasks/${localStorage.getItem("user")}`);
    setTasks(res.data);
  };

  const addTask = async () => {
    const res = await axios.post("/api/tasks", {
      userId: localStorage.getItem("user"),
      title
    });
    setTasks([...tasks, res.data]);
  };

  return (
    <div>
      <h2>Task Manager</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task Title" />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default Tasks;
