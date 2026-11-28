// Object.freeze() freezes the object to make it 100% immutable, preventing its keys or values from being modified, deleted, or added by mistake at runtime.
export const AUTH_MESSAGES = Object.freeze({
    INVALID_CREDENTIALS: "The credentials are incorrect",
    EMAIL_IN_USE: "That email address is already in use",
    UNAUTHORIZED: "Unauthorized access",
    USER_NOT_FOUND: "User account not found",
    SESSION_EXPIRED: "Session expired, please log in again",
    INVALID_ID: "Invalid id, please log in again",
    SESSION_CNBC: "The user session could not be created",
    NO_SESSION_FOUND: "No active session was found. Please log in with your account or sign up.",
    TOKEN_THEFT: "A token theft has been detected. Please log in again."
});

export const TASK_MESSAGES = Object.freeze({
    NOT_FOUND: "Task not found",
    CREATE_SUCCESS: "Task created successfully",
    MISSING_CONTENT: "You must fill in the required fields"
});

export const SESSION_MESSAGES = Object.freeze({
    NOT_FOUND: "Session not found",
    MISSING_ID: "You must give the id of a session",
    MISSING_NAME: "You must give the name of the session",
});

export const COMMON_MESSAGES = Object.freeze({
    INTERNAL_SERVER_ERROR: "An unexpected internal server error occurred",
    BAD_REQUEST: "Invalid input parameters",
    NO_TOKEN: "No token, authorization denied",
    TOKEN_EXPIRED: "Token expired",
    INVALID_TOKEN: "Invalid token, please log in again",
    ALREADY_AUTH: "Already authenticated"
});
