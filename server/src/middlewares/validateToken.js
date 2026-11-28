import mongoose from "mongoose";

import { COMMON_MESSAGES as CM, AUTH_MESSAGES as AM } from "../constants/messages.js";
import { JWT as J} from "../config/config.js";

import User from "../models/user.model.js";
import { createError } from "../libs/httpError.js";
import { formatUserDTO } from "../dtos/user.dto.js";
import { verifyToken } from "../libs/jwt.js";

export const authRequired = async (req, res, next) => {
    const { accessToken } = req.cookies;
    if (!accessToken) createError(CM.NO_TOKEN, 401);

    let tokenPayload;
    try {
        tokenPayload = verifyToken(accessToken, J.ACCESS_TOKEN_SECRET);
    } catch (error) {
        if (error.name === "TokenExpiredError") createError(CM.TOKEN_EXPIRED, 401);
        if (error.name === "JsonWebTokenError") createError(CM.INVALID_TOKEN, 403); 

        throw error; //If the error has not been classified, we send it to the errorHandler
    }

    //ID Verification
    if (!mongoose.Types.ObjectId.isValid(tokenPayload.userId)) {
        createError(AM.INVALID_ID, 400);
    }

    //Checking if the user is in the database
    const userFound = await User.findById(tokenPayload.userId);
    if (!userFound) createError(AM.USER_NOT_FOUND, 404);

    req.user = formatUserDTO(userFound, {sessionId: tokenPayload.sessionId});

    next();
};

export const isNotAuth = (req, res, next) => {
    try {
        const { accessToken } = req.cookies;
        if (!accessToken) return next(); // If there is no token, the user is not authenticated

        // If there is a token, we check if it is valid
        verifyToken(accessToken, J.ACCESS_TOKEN_SECRET);

        // If the token is VALID, you are already logged in -> We block the request
        createError(CM.ALREADY_AUTH, 400);
    } catch (error) {
        // If the error was thrown by createError(CM.ALREADY_AUTH), we send it to the error handler
        if (error.statusCode === 400) {
            return next(error);
        }

        // If jwt.verify fails (token expired or tampered with), we clear the corrupted cookie and allow the user to proceed
        res.clearCookie("accessToken");
        next();
    }
};
