import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4000/api",
    withCredentials: true, // Allows the browser to automatically send and receive session cookies (such as the JWT) in client-server requests.
});

// Concurrency control flags
api._isRefreshing = false;
api._failedQueue = [];
api._hasRefreshFailed = false; //Flag to block new attempts if the refresh has already failed

// HTTP request processing queue
const processQueue = (error, token = null) => {
    api._failedQueue.forEach(({ resolve, reject }) => {
        if (error) {
            reject(error)
        } else {
            resolve(token);
        }
    });

    api._failedQueue = [];
};

// Adds a failed request to the queue.
const enqueueRequest = (originalRequest) => {
    return new Promise((resolve, reject) => {
        api._failedQueue.push({ resolve, reject });
    }).then(() => api(originalRequest));
}

/**
 * Manages the token refresh flow and retries for blocked requests.
 * Prevents duplicate calls to the backend using a semaphore (_isRefreshing).
 */
const handleTokenRefresh = async (originalRequest) => {
    // If there is already an active renewal process, we send the request to the queue
    if (api._isRefreshing) {
        return enqueueRequest(originalRequest);
    }

    originalRequest._retry = true;
    api._isRefreshing = true;

    try {
        //Call to the backend to refresh the token
        await api.post("/refresh-token");

        //If the token was successfully renewed, we release all requests in the queue
        processQueue(null);

        //We retry the original request
        return api(originalRequest)
    } catch (refreshError) {
        // If the refresh token failed or expired, we reject the queue and log the user out
        api._hasRefreshFailed = true;
        processQueue(refreshError)
        
        // Solo redirigir si no estamos ya en /login
        if (window.location.pathname !== "/login") {
            window.location.href = "/login";
        }

        return Promise.reject(refreshError);
    } finally {
        // We guarantee that the “barrier” will open regardless of whether the operation succeeded or failed
        api._isRefreshing = false;
    }
}

//Response Interceptor
api.interceptors.response.use(
    (res) => res, async (error) => {
        const originalRequest = error.config;
        const requestUrl = originalRequest.url || '';

        // Si el refresh ya falló, abortamos cualquier petición en curso inmediatamente
        if (api._hasRefreshFailed) {
            return Promise.reject(error);
        }

        // We prevent any attempt at an infinite loop if the route that failed is the refresh route itself
        if (requestUrl.includes('/refresh-token') || requestUrl.includes('/login')) {
            return Promise.reject(error);
        }

        // If we receive a 401 and the request has not yet been retried
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            return handleTokenRefresh(originalRequest);
        }

        return Promise.reject(error);
    }
)

export default api;
