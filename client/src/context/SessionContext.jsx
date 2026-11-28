import { createContext, useContext, useState } from "react";
import {
    getSessionRequest,
    getSessionsRequest,
    updateSessionRequest,
    deleteSessionRequest,
    deleteSessionsRequest,
} from "../api/sessions.api";

const SessionContext = createContext();

export const useSessions = () => {
    const context = useContext(SessionContext);
    if (!context) {
        throw new Error("useSessions must be used within a SessionProvider");
    }

    return context;
};

export function SessionProvider({ children }) {
    const [sessions, setSessions] = useState([]);

    const getSessions = async () => {
        try {
            const res = await getSessionsRequest();
            setSessions(res.data);
        } catch (error) {
            throw error;
        }
    };

    const getSession = async (id) => {
        try {
            const res = await getSessionRequest(id);

            return res.data;
        } catch (error) {
            throw error;
        }
    };

    const deleteSession = async (id, password) => {
        try {
            const res = await deleteSessionRequest(id, password);
            if (res.status == 204) {
                setSessions(sessions.filter((s) => s._id !== id));
            }
        } catch (error) {
            throw error;
        }
    };

    const deleteSessions = async (id) => {
        try {
            const res = await deleteSessionsRequest(id);
            if (res.status == 204) {
                setSessions([]);
            }
        } catch (error) {
            throw error;
        }
    };

    const updateSession = async (id, name) => {
        try {
            await updateSessionRequest(id, name);
        } catch (error) {
            throw error;
        }
    };

    return (
        <SessionContext.Provider
            value={{
                sessions,
                getSession,
                deleteSession,
                deleteSessions,
                getSessions,
                updateSession,
            }}
        >
            {children}
        </SessionContext.Provider>
    );
}
