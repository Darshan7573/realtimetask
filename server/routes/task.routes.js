import express from "express";
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.middleware.js";
import {
    createTaskSchema,
    updateTaskSchema,
} from "../validator/task.validtor.js";

const router = express.Router();

// CREATE
router.post("/tasks", validate(createTaskSchema), createTask);

// GET ALL
router.get("/tasks", getTasks);

// UPDATE (status / full update)
router.patch("/tasks/:id/status", validate(updateTaskSchema), updateTask);

// DELETE
router.delete("/tasks/:id", deleteTask);

export default router;