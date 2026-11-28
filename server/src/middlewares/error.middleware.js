import { COMMON_MESSAGES as M } from "../constants/messages.js";
import ErrorLog from "../models/errorLog.model.js";
import { getRealIp } from "../libs/getIp.js";
import { NODE_ENV } from "../config/config.js";

export const errorHandler = (err, req, res, next) => {
    // If the error is operational (AppError) or has a statusCode, we display its message.
    // If it is an unknown error (500), it is hidden for security reasons.
    const statusCode = err.statusCode || err.status || 500;
    const isSafeMessage = statusCode < 500;

    const clientMessage = isSafeMessage ? err.message : M.INTERNAL_SERVER_ERROR;

    // Logs the error internally
    if (statusCode >= 500) {
        console.error(`[CRITICAL ERROR LOG]: ${err.message}`, {
            stack: err.stack,
            path: req.originalUrl,
            method: req.method,
            statusCode: statusCode,
            user: req.user ? req.user.id : null,
            ip: getRealIp(req),
            userAgent: req.get("User-Agent"),
            environment: NODE_ENV,
            timestamp: new Date().toISOString(),
        });

        const newErrorLog = new ErrorLog({
            message: err.message,
            stack: err.stack,
            path: req.originalUrl,
            method: req.method,
            statusCode: statusCode,
            user: req.user ? req.user.id : null,
            ip: getRealIp(req),
            userAgent: req.get("User-Agent"),
            environment: NODE_ENV,
            timestamp: new Date().toISOString(),
        });

        newErrorLog.save().catch((err) => {
            console.error("Error saving the error log into the DB");
        });
    }

    // Ensures consistency by always returning an array of strings for React
    return res.status(statusCode).json([clientMessage]);
};
