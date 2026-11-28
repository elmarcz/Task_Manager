import api from "./api.js";

export const getSessionRequest = (id) => api.get(`/session/${id}`);
export const getSessionsRequest = () => api.get("/sessions");
export const updateSessionRequest = (id, name) => api.put(`/session/${id}`, { name });
export const deleteSessionRequest = (id, password) => api.delete(`/session/${id}`, { data: { password } });
export const deleteSessionsRequest = (password) => api.delete('/sessions', { data: { password } });
