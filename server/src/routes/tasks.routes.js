import { Router } from "express";

import * as taskCtrl from "../controllers/task.controller.js";
import { authRequired } from "../middlewares/validateToken.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { createTaskSchema } from "../../../shared/schemas/task.schema.js";

const router = Router();

// --- Public Routes (For Unauthenticated Users Only) ---

// --- Private Routes (Require a token) ---
router.get("/tasks/:id", authRequired, taskCtrl.getTask);

router.get("/tasks", authRequired, taskCtrl.getTasks);
router.post(
    "/tasks",
    authRequired,
    validateSchema(createTaskSchema),
    taskCtrl.createTask,
);

router.delete("/tasks/:id", authRequired, taskCtrl.deleteTask);
router.put("/tasks/:id", authRequired, taskCtrl.updateTask);

export default router;
