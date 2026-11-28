import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

// Protects private routes by verifying session state before rendering child components.
function ProtectedRoute({ requireAuth = true, redirectTo }) {
    const { loading, isAuthenticated } = useAuth();

    // Render placeholder view while session verification is in progress.
    if (loading) return <h1>Loading...</h1>;

    // Redirect unauthenticated users to the login route and replace history entry.
    if (requireAuth && !isAuthenticated)
        return <Navigate to={redirectTo || "/login"} replace />;

    // Redirect authenticated users to the tasks route and replace history entry.
    if (!requireAuth && isAuthenticated) {
        return <Navigate to={redirectTo || "/tasks"} replace />;
    }

    // Render nested child route components when authenticated.
    return <Outlet />;
}

export default ProtectedRoute;
