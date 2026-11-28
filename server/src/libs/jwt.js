import jwt from "jsonwebtoken";
import crypto from "crypto";

import { JWT as J } from "../config/config.js"

export const verifyToken = (token, secret) => {
    return jwt.verify(token, secret);
}

export const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

export function createAccessToken(userId, sessionId) {
    const payload = { userId: userId, sessionId: sessionId };

    // Sign the token with its unique secret
    const accessToken = jwt.sign(
        payload,
        J.ACCESS_TOKEN_SECRET,
        { expiresIn: J.accessExpires },
    );

    //Return the original token (unhashed) to send it to the client in a cookie
    return accessToken;
}

export function createRefreshToken(userId, sessionId) {
    // Define the basic payload
    const payload = { userId: userId, sessionId: sessionId };

    // Sign the token with its unique secret (90 days)
    const refreshToken = jwt.sign(
        payload,
        J.REFRESH_TOKEN_SECRET,
        { expiresIn: J.refreshExpires },
    );

    //Return the original token (unhashed) to send it to the client in a cookie
    return refreshToken;
}