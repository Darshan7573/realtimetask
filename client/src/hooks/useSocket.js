import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_API_URL);

export const useSocket = (handlers) => {
    useEffect(() => {
        socket.on("task:created", handlers.onCreate);
        socket.on("task:updated", handlers.onUpdate);
        socket.on("task:deleted", handlers.onDelete);

        return () => {
            socket.off("task:created");
            socket.off("task:updated");
            socket.off("task:deleted");
        };
    }, []);
};