/**
 * Creates and throws a custom HTTP operational error.
 * 
 * @param {string} message - Error description for the client.
 * @param {number} statusCode - HTTP status code (e.g., 400, 401, 404).
 */
export const createError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    
    throw error;
};