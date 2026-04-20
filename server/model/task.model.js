import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            required: [true, "Priority is required"],
            default: "low",
        },

        status: {
            type: String,
            enum: ["todo", "in-progress", "done"],
            default: "todo",
        },

        assignee: {
            type: String,
            required: [true, "Assignee is required"],
            trim: true,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt
    }
);

const Task = mongoose.model("Task", taskSchema);

taskSchema.index({ priority: 1 });

export default Task;