import API from "../services/api";

const colors = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    high: "bg-red-500",
};

const TaskCard = ({ task }) => {
    const updateStatus = async () => {
        const next =
            task.status === "todo"
                ? "in-progress"
                : task.status === "in-progress"
                    ? "done"
                    : "todo";

        await API.patch(`/api/tasks/${task._id}/status`, { status: next });
    };

    const deleteTask = async () => {
        await API.delete(`/api/tasks/${task._id}`);
    };

    return (
        <div className="bg-white p-3 rounded shadow mb-3">
            <h3 className="font-bold">{task.title}</h3>
            <p className="text-sm">{task.description}</p>

            <span className={`text-white px-2 py-1 text-xs rounded ${colors[task.priority]}`}>
                {task.priority}
            </span>

            <p className="text-xs mt-2">👤 {task.assignee}</p>
            <p className="text-xs mt-2 p-1">Task Status:-{task.status}</p>

            <div className="flex gap-2 mt-2 ">
                <button title="Update the Task" onClick={updateStatus} className={`${task.status === "done" ? "hidden" : "block"} text-blue-500 text-sm cursor-pointer border p-1 rounded hover:bg-blue-200`}>
                    Move
                </button>
                <button title="Delete the Task" onClick={deleteTask} className={`text-red-500 text-sm cursor-pointer border p-1 rounded hover:bg-red-200`}>
                    Delete
                </button>
            </div>
        </div >
    );
};

export default TaskCard;