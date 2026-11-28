/**
 * Store the backend errors in the corresponding fields of the React Hook Form.
 * @param {Object} error - Axios error object/request.
 * @param {Function} setError - The `setError` function in react-hook-form.
 */
export const handleServerErrors = (error, setError) => {
    console.log(error)
    const serverErrors = error.response?.data;
    const message = Array.isArray(serverErrors)
        ? serverErrors[0]
        : serverErrors?.message || "Error connecting to the server";

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("email")) {
        setError("email", { type: "server", message });
    } else if (
        lowerMessage.includes("username") ||
        lowerMessage.includes("usuario")
    ) {
        setError("username", { type: "server", message });
    } else if (
        lowerMessage.includes("password") ||
        lowerMessage.includes("contraseña") 
    ) {
        setError("password", { type: "server", message });
    } else if (
        lowerMessage.includes("name") ||
        lowerMessage.includes("nombre")
    ) {
        setError("name", { type: "server", message });
    } else {
        setError("root", { type: "server", message });
    }
};
