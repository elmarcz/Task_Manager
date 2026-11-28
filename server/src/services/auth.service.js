import geoip from "geoip-lite"

import Session from "../models/session.model.js"
import { JWT as J } from "../config/config.js"
import { createAccessToken, createRefreshToken, hashToken } from "../libs/jwt.js"

export const createAuthSession = async (user, userAgent, ipAddress) => {
    const geo = geoip.lookup(ipAddress);
    const location = geo ? `${geo.city}, ${geo.country}` : "Unknown location";

    const newSession = new Session({
        userId: user._id,
        deviceInfo: userAgent,
        ipAddress,
        location,
        tokenExpiresAt: new Date(Date.now() + J.refreshMaxAge),
        refreshTokenHash: "temp"
    })

    await newSession.save()

    // Generate the tokens
    const accessToken = await createAccessToken(user._id, newSession._id);
    const refreshToken = createRefreshToken(user._id, newSession._id);

    // Refresh the session with the token hash.
    // Since `newSession` is in memory, there's no need to run a query, which helps us optimize resources
    newSession.refreshTokenHash = hashToken(refreshToken);
    await newSession.save();

    return {
        sessionId: newSession._id,
        tokens: { accessToken, refreshToken }
    };
}