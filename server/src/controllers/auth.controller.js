import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import { NODE_ENV, PASSWORD_SALT, JWT as J } from "../config/config.js";

//models
import User from "../models/user.model.js";
import Session from "../models/session.model.js";

//libs
import { createAccessToken } from "../libs/jwt.js";
import { createError } from "../libs/httpError.js";
import { getRealIp } from "../libs/getIp.js";
import {
    verifyToken as verify,
    hashToken,
    createRefreshToken,
} from "../libs/jwt.js";

import {
    AUTH_MESSAGES as AM,
    COMMON_MESSAGES as CM
} from "../constants/messages.js";
import { formatUserDTO } from "../dtos/user.dto.js";
import { createAuthSession } from "../services/auth.service.js";

const COOKIE_OPTIONS = {
    httpOnly: true, // Blocks access from JavaScript in the browser (protects against XSS)
    secure: NODE_ENV === "production", // In production, it only uses HTTPS
    sameSite: NODE_ENV === "production" ? "none" : "lax", // Protects against CSRF attacks
    maxAge: J.refreshMaxAge,
};

const createTokenCookies = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, COOKIE_OPTIONS);
    res.cookie("refreshToken", refreshToken, COOKIE_OPTIONS);
}

// Routes
export const register = async (req, res) => {
    const { username, email, password } = req.body;

    const userFound = await User.findOne({ email: email });
    if (userFound) createError(AM.EMAIL_IN_USE, 400);

    const passwordHash = await bcrypt.hash(password, PASSWORD_SALT);
    const newUser = new User({
        username,
        email,
        password: passwordHash,
    });
    const userSaved = await newUser.save();

    // Creating the session
    const userAgent = req.get("user-agent") || "Unknown";
    const tokens = await createAuthSession(userSaved._id, userAgent, getRealIp(req));

    createTokenCookies(res, tokens.accessToken, tokens.refreshToken);

    res.json(formatUserDTO(userSaved.toObject()));
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const userFound = await User.findOne({ email: email }).lean();
    if (!userFound) createError(AM.INVALID_CREDENTIALS, 400);

    const isMatch = await bcrypt.compare(password, userFound.password);
    if (!isMatch) createError(AM.INVALID_CREDENTIALS, 400);

    // Creating the session
    const userAgent = req.get("user-agent") || "Unknown";
    const { tokens, sessionId } = await createAuthSession(userFound._id, userAgent, getRealIp(req));

    createTokenCookies(res, tokens.accessToken, tokens.refreshToken);

    // Returning only the necessary public fields.
    res.json(formatUserDTO(userFound, { sessionId: sessionId }));
};

export const logout = async (req, res) => {
    const { refreshToken } = req.cookies;
    const { maxAge, ...clearOptions } = COOKIE_OPTIONS; // Exclude maxAge because passing it to clearCookie causes some browsers to ignore cookie deletion.

    if (!refreshToken) createError(CM.NO_TOKEN, 401);

    // Check that the refresh token is valid
    let decoded;
    try {
        decoded = verify(refreshToken, J.REFRESH_TOKEN_SECRET);
    } catch (error) {
        createError(CM.NO_TOKEN, 401);
    }

    // Check that the session exists in the database
    if (!mongoose.Types.ObjectId.isValid(decoded.sessionId)) {
        createError(AM.INVALID_ID, 400);
    }

    //Deleting session
    await Session.findOneAndDelete({
        _id: decoded.sessionId,
        userId: req.user.id, // Only allows the user to delete their own sessions
    });

    //Deleting tokens
    res.clearCookie("accessToken", clearOptions);
    res.clearCookie("refreshToken", clearOptions);

    return res.sendStatus(200);
};

export const verifyToken = async (req, res) => {
    const { accessToken } = req.cookies;
    if (!accessToken) createError(CM.NO_TOKEN, 401);

    // Check that the refresh token is valid
    let decoded;
    try {
        decoded = verify(accessToken, J.ACCESS_TOKEN_SECRET);
    } catch (error) {
        createError(CM.NO_TOKEN, 401);
    }

    res.json(formatUserDTO(req.user, { sessionId: decoded.sessionId }));
};

export const refreshTokenRotation = async (req, res, next) => {
    // Check if there is a refresh token
    const { refreshToken } = req.cookies;
    if (!refreshToken) createError(CM.NO_TOKEN, 401);

    // Check that the refresh token is valid
    let decoded;
    try {
        decoded = verify(refreshToken, J.REFRESH_TOKEN_SECRET);
    } catch (error) {
        createError(CM.NO_TOKEN, 401);
    }

    // Check that the user exists in the database
    if (!mongoose.Types.ObjectId.isValid(decoded.userId)) {
        createError(AM.INVALID_ID, 400);
    }

    const userFound = await User.findById(decoded.userId);
    if (!userFound) createError(AM.USER_NOT_FOUND, 404);

    // Check that the refresh token is associated with the user
    const sessionFound = await Session.findById(decoded.sessionId);
    if (!sessionFound) createError(AM.NO_SESSION_FOUND, 401);

    const hashedToken = hashToken(refreshToken);
    if (hashedToken != sessionFound.refreshTokenHash) {
        //Major error: token theft!
        await Session.deleteMany({ userId: sessionFound.userId }); // Logging out on all devices
        createError(AM.TOKEN_THEFT, 403);
    }

    // Generate new tokens
    const newAccessToken = await createAccessToken(userFound._id, sessionFound._id);
    const newRefreshToken = createRefreshToken(
        userFound._id,
        sessionFound._id
    );

    // We store it in the database so we can perform the rotations
    await Session.findByIdAndUpdate(sessionFound._id, {
        refreshTokenHash: hashToken(newRefreshToken),
        tokenExpiresAt: new Date(Date.now() + J.refreshMaxAge),
    });

    //Storing tokens in cookies
    createTokenCookies(res, newAccessToken, newRefreshToken);

    return res.sendStatus(200);
};
