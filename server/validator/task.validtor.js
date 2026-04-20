import { z } from "zod";

// CREATE schema
export const createTaskSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required"),

    description: z
        .string()
        .min(1, "Description is required"),

    priority: z
        .enum(["low", "medium", "high"], {
            errorMap: () => ({ message: "Priority must be low, medium or high" }),
        }),

    status: z
        .enum(["todo", "in-progress", "done"])
        .optional(),

    assignee: z
        .string()
        .min(1, "Assignee is required"),
});

// UPDATE schema (partial allowed)
export const updateTaskSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    status: z.enum(["todo", "in-progress", "done"]).optional(),
    assignee: z.string().min(1).optional(),
});