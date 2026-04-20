import express from "express";
import dotenv from "dotenv";
import http from "http";
import connectDB from "./config/dbconfig.js";
import { initSocket } from "./config/socket.js";
import taskRoutes from "./routes/task.routes.js";
import cors from "cors";

dotenv.config();

const app = express();
const server = http.createServer(app);

// DB
connectDB();

// Middlewares
app.use(express.json());
app.use(
    cors({
        origin: process.env.CLIENT_ORIGIN || "*",
        credentials: true,
    })
);

// Routes
app.use("/api", taskRoutes);

app.get("/", (req, res) => {
    res.send("API Running...");
});

// Socket init
initSocket(server);

// Start server (IMPORTANT)
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});