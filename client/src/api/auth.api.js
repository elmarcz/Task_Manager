import api from "./api.js";

export const registerRequest = (user) => api.post("/register", user);
export const loginRequest = (user) => api.post("/login", user);

export const logoutRequest = () => api.post("/logout");
export const verifyTokenRequest = () => api.get("/verify");
export const refreshTokenRequest = () => api.post("/refresh-token");
