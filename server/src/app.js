import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/tasks.routes.js";
import sessionRoutes from "./routes/sessions.routes.js";

import { errorHandler } from "./middlewares/error.middleware.js";
import { IS_PRODUCTION } from "./config/config.js";

const app = express();

app.set('trust proxy', true);

// --- Middlewares ---
// Restricts cross-origin requests exclusively to the frontend client and enables credential transfer via HTTP cookies.
app.use(
    cors({
        // Allows the backend to accept requests and read cookies sent only from the frontend's domain (localhost:5173).
        origin: true,
        credentials: true,
    }),
);
app.use(express.json()); // Parses incoming JSON payloads and populates req.body.
app.use(cookieParser()); // Parses Cookie header and populates req.cookies.

// HTTP request logger middleware for development debugging.
app.use(morgan('dev'));

// --- API Routes ---
app.use("/api", authRoutes);
app.use("/api", taskRoutes);
app.use("/api", sessionRoutes);

// --- Fallback & Error Handling ---
// Catch-all handler for undefined API routes (404 Not Found).
app.use((req, res) => {
    res.status(404).json({ message: "Resource not found" });
});

app.use(errorHandler); // Centralized global error middleware for catching internal application exceptions (500).

export default app;
