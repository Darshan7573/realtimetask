import Task from "../model/task.model.js";
import { getIO } from "../config/socket.js";

/**
 * @desc    Create Task
 * @route   POST /tasks
 */
export const createTask = async (req, res) => {
    try {
        const { title, description, priority, status, assignee } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            status,
            assignee,
        });

        // 🔥 Emit event to all clients
        getIO().emit("task:created", task);

        res.status(201).json({
            success: true,
            data: task,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * @desc    Get All Tasks
 * @route   GET /tasks
 */
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * @desc    Update Task Status
 * @route   PATCH /tasks/:id
 */
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        // 🔥 Emit update event
        getIO().emit("task:updated", updatedTask);

        res.status(200).json({
            success: true,
            data: updatedTask,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/**
 * @desc    Delete Task
 * @route   DELETE /tasks/:id
 */
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        // 🔥 Emit delete event
        getIO().emit("task:deleted", id);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};