import { useContext, createContext, useState, useEffect } from "react";

import {
    registerRequest,
    loginRequest,
    verifyTokenRequest,
    logoutRequest,
    refreshTokenRequest,
} from "../api/auth.api";

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(true);

    const signup = async (values) => {
        try {
            const res = await registerRequest(values);

            setUser(res.data);
            setIsAuthenticated(true);
        } catch (error) {
            throw error; //Throwing the error so that the `sending` function in `RegisterPage` can render the error message
        }
    };

    const signin = async (user) => {
        try {
            const res = await loginRequest(user);
            setIsAuthenticated(true);
            setUser(res.data);
        } catch (error) {
            throw error; //Throwing the error so that the `sending` function in `LoginPage` can render the error message
        }
    };

    const logout = async () => {
        try {
            await logoutRequest();
            setIsAuthenticated(false);
            setUser(null);
        } catch (error) {
            throw error; //Throwing the error so that the `sending` function in `LoginPage` can render the error message
        }
    };

    // Deleting errors after 5s
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [errors]);

    // Verifies user session on mount and updates auth state before turning off loading.
    useEffect(() => {
        async function checkLogin() {
            let res;
            try {
                res = await verifyTokenRequest();
                if (!res.data) {
                    setIsAuthenticated(false);
                    return;
                }

                setIsAuthenticated(true);
                setUser(res.data);
            } catch (error) {
                //If the error is 401, the problem is most likely that the access token has expired. Let's try requesting a new access token.
                if (error.status == 401) {
                    try {
                        //Haciendo la peticion a /refresh-token
                        await refreshTokenRequest();

                        const resVerify = await verifyTokenRequest();
                        setIsAuthenticated(true);
                        setUser(resVerify.data);

                        return;
                    } catch (error) {
                        console.error(
                            "The refresh token has also expired or is invalid.",
                        );
                    }
                }

                setIsAuthenticated(false);
                setUser(null);
            } finally {
                setLoading(false); // Always stop loading regardless of success or error so ProtectedRoute can redirect properly.
            }
        }

        checkLogin();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                signup,
                signin,
                logout,
                user,
                isAuthenticated,
                loading,
                errors,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
