import { Router } from "express";

import * as authCtrl from "../controllers/auth.controller.js";
import { authRequired, isNotAuth } from "../middlewares/validateToken.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { registerSchema, loginSchema } from "../../../shared/schemas/auth.schema.js";

const router = Router();

// --- Public Routes (For Unauthenticated Users Only) ---
router.post(
    "/register",
    isNotAuth,
    validateSchema(registerSchema),
    authCtrl.register,
);
router.post("/login", isNotAuth, validateSchema(loginSchema), authCtrl.login);

// --- Private Routes (Require a token) ---
router.post("/logout", authRequired, authCtrl.logout);
router.get("/verify", authRequired, authCtrl.verifyToken);

// --- Refresh Token ---
router.post("/refresh-token", authCtrl.refreshTokenRotation);

export default router;
