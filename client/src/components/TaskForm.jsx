import { useState } from "react";
import API from "../services/api";

const TaskForm = ({ refresh }) => {
    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "low",
        assignee: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await API.post("/api/tasks", form);
        setForm({ title: "", description: "", priority: "low", assignee: "" });
        refresh();
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded mb-4">
            <input
                placeholder="Title"
                className="border p-2 w-full mb-2"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <input
                placeholder="Description"
                className="border p-2 w-full mb-2"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <select
                className="border p-2 w-full mb-2"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <input
                placeholder="Assignee"
                className="border p-2 w-full mb-2"
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
            />

            <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600">
                Add Task
            </button>
        </form>
    );
};

export default TaskForm;