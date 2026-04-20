import TaskCard from "./TaskCard";

const Column = ({ title, tasks }) => {
    return (
        <div className="flex-1 bg-gray-100 p-3 rounded">
            <h2 className="font-bold mb-3">{title}</h2>

            {tasks.map((task) => (
                <TaskCard key={task._id} task={task} />
            ))}
        </div>
    );
};

export default Column;