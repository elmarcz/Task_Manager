import { useEffect, useState } from "react";
import { UAParser } from "ua-parser-js";

import days from "dayjs";
import utc from "dayjs/plugin/utc";

//Context
import { useSessions } from "../context/SessionContext";
import { useAuth } from "../context/AuthContext";

//Components
import { Button } from "../components/ui";
import { DeviceIcon } from "../components/icons/DeviceIcon.jsx";
import DeleteSessionForm from "../components/modals/DeleteSessionForm.jsx";
import EditSessionForm from "../components/modals/EditSessionForm.jsx";

days.extend(utc);

export default function SessionPage() {
    //Load sessions
    useEffect(() => {
        getSessions();
    }, []);

    const { user, logout } = useAuth();
    const { getSessions, sessions } = useSessions();

    const [modalState, setModalState] = useState({
        isOpen: false,
        allSessions: false,
        type: null, // 'delete' or 'edit'
        session: null, // The object of the selected session
    });

    const parsedSessions = () => {
        const formattedSessions = sessions.map((session) => {
            const parser = new UAParser(session.deviceInfo);
            const browserInfo = parser.getResult();

            const isThisDevice = session.id === user.sessionId;

            return {
                ...session,
                isThisDevice,
                browser: {
                    name: browserInfo.browser.name || "Unknown",
                    version: browserInfo.browser.version || "Unknown",
                    os: browserInfo.os.name || "Unknown",
                },
            };
        });

        //We've set it so that the current session (“This device”) always appears at the very top
        return formattedSessions.sort(
            (a, b) => (b.isThisDevice ? 1 : 0) - (a.isThisDevice ? 1 : 0),
        );
    };

    const handleOpenModal = (type, session = null) => {
        if (type == "delete") {
            setModalState({
                isOpen: true,
                allSessions: session == null,
                type: "delete",
                session,
            });
        } else if (type == "edit") {
            setModalState({
                isOpen: true,
                type: "edit",
                session,
            });
        }
    };

    const handleCloseModal = () => {
        setModalState({
            isOpen: false,
            allSessions: false,
            type: null,
            session: null,
        });
    };

    return (
        <div className="flex flex-col justify-center">
            <header>
                <h1 className="text-3xl font-bold text-center">Your devices</h1>
                <p className="text-xs text-gray-100 text-center">
                    Where are you logged in?
                </p>
            </header>

            <div
                className="
                content mt-10 flex justify-center content-center flex-col w-md
                self-center rounded-md
            "
            >
                {parsedSessions().map((session) => (
                    <div
                        className="
                    session bg-zinc-900 border border-zinc-800 mt-2 p-4 rounded-md"
                        key={session.id}
                    >
                        {/* Header: Title and Buttons */}
                        <div className="flex justify-between">
                            <div className="flex items-center">
                                <DeviceIcon
                                    isMobile={session.browser.name.includes(
                                        "Mobile",
                                    )}
                                />
                                <h1 className="font-bold ml-2">
                                    {session.browser.os} -{" "}
                                    {session.name
                                        ? session.name
                                        : session.browser.name}
                                </h1>
                            </div>

                            {session.isThisDevice && (
                                <p className="text-sm text-green-400">
                                    This device
                                </p>
                            )}
                        </div>
                        <p className="text-sm font-light mt-1 mb-3">
                            {session.location}
                        </p>

                        <div className="flex justify-between pt-1 border-t border-zinc-800/60 content-center">
                            {/* Footer: Metadatos (Fecha) */}
                            <div className=" flex items-center justify-between text-xs text-zinc-500">
                                <div className="flex items-center gap-1.5">
                                    <svg
                                        className="w-3.5 h-3.5 text-zinc-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                    <span>
                                        {days(session.tokenCreatedAt)
                                            .utc()
                                            .format("DD/MM/YYYY")}
                                    </span>
                                </div>
                            </div>

                            {/* Card actions */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                <Button
                                    variant="ghost"
                                    size="md"
                                    className="text-zinc-400 hover:text-sky-400 px-2 py-1 h-8 text-xs"
                                    onClick={() =>
                                        handleOpenModal("edit", session)
                                    }
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="md"
                                    className="text-zinc-400 hover:text-red-400 hover:bg-red-500/10 px-2 py-1 h-8 text-xs"
                                    onClick={() =>
                                        handleOpenModal("delete", session)
                                    }
                                >
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}

                {modalState.isOpen && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
                        {modalState.type === "delete" ? (
                            <DeleteSessionForm
                                modalState={modalState}
                                onClose={handleCloseModal}
                                logout={logout}
                            />
                        ) : (
                            <EditSessionForm
                                modalState={modalState}
                                onClose={handleCloseModal}
                            />
                        )}
                    </div>
                )}

                <Button
                    variant="danger"
                    className="mt-4"
                    onClick={() => handleOpenModal("delete")}
                >
                    Close all sessions
                </Button>
            </div>
        </div>
    );
}
