import { Router } from "express";

import * as sessionController from "../controllers/session.controller.js";
import { authRequired } from "../middlewares/validateToken.js";

const router = Router();

// --- Public Routes (For Unauthenticated Users Only) ---

// --- Private Routes (Require a token) ---
router.get("/sessions", authRequired, sessionController.getSessions);

router.get("/session/:id", authRequired, sessionController.getSession);

router.put("/session/:id", authRequired, sessionController.updateSessionName);

router.delete("/session/:id", authRequired, sessionController.deleteSession);

router.delete("/sessions", authRequired, sessionController.deleteAllSessions);

export default router;
