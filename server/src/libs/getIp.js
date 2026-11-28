export function getRealIp(req) {
    //Standard header sent by proxies/load balancers
    const xForwardedFor = req.headers["x-forwarded-for"];

    if (xForwardedFor) {
        // ‘x-forwarded-for’ can be a list: “CLIENT_IP, PROXY_1, PROXY_2”
        // The user's actual IP address is always the FIRST one on the list
        return xForwardedFor.split(",")[0].trim();
    }

    // Specific headers for common services
    if (req.headers["cf-connecting-ip"]) {
        return req.headers["cf-connecting-ip"]; // Cloudflare
    }

    // Fallback to the IP address of the direct socket connection
    return req.ip || req.socket.remoteAddress || null;
}
