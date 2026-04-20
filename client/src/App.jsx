import React from "react";
import { useEffect, useState } from "react";
import API from "./services/api";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import { useSocket } from "./hooks/useSocket";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/api/tasks");
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔥 socket updates
  useSocket({
    onCreate: (task) => setTasks((prev) => [task, ...prev]),
    onUpdate: (updated) =>
      setTasks((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      ),
    onDelete: (id) =>
      setTasks((prev) => prev.filter((t) => t._id !== id)),
  });

  const todo = tasks.filter((t) => t.status === "todo");
  const inProgress = tasks.filter((t) => t.status === "in-progress");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <div className="p-6">
      <TaskForm refresh={fetchTasks} />

      <div className="flex gap-4">
        <Column title="To Do" tasks={todo} />
        <Column title="In Progress" tasks={inProgress} />
        <Column title="Done" tasks={done} />
      </div>
    </div>
  );
}

export default App;