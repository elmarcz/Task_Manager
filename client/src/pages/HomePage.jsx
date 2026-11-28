import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="flex-1 flex flex-col justify-center items-center py-8 px-4">
            {/* TARJETA PRINCIPAL / HERO */}
            <div className="max-w-3xl w-full bg-zinc-800/80 border border-zinc-700/60 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-2xl text-center space-y-6 relative overflow-hidden">
                {/* Glow decorativo de fondo */}
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

                {/* Badge superior */}
                <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold px-3 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                    MERN Stack Task Manager
                </div>

                {/* Título Principal */}
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
                    Organize your projects with{" "}
                    <span className="bg-linear-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                        Task Manager
                    </span>
                </h1>

                {/* Descripción corta y concisa */}
                <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                    An agile and secure platform for managing your daily tasks.
                    It ensures data persistence with MongoDB, real-time
                    validation, and robust authentication using JWT.
                </p>

                {/* Botón de Acción Principal */}
                <div className="pt-4 flex justify-center">
                    <Link
                        to={isAuthenticated ? "/tasks" : "/register"}
                        className="group relative inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-sky-600/25 hover:shadow-sky-500/40 active:scale-[0.98]"
                    >
                        <span>
                            {isAuthenticated
                                ? "Ir a mis tareas"
                                : "Empezar ahora"}
                        </span>
                        <svg
                            className="w-4 h-4 transition-transform group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* SECCIÓN DE CARACTERÍSTICAS (3 Tarjetas) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full mt-6">
                <div className="bg-zinc-800/40 border border-zinc-800 p-4 rounded-xl text-left">
                    <h3 className="text-white font-semibold text-sm mb-1">
                        🔐 Secure Authentication
                    </h3>
                    <p className="text-zinc-400 text-xs">
                        Managing sessions protected by HttpOnly cookies and
                        JWT.
                    </p>
                </div>
                <div className="bg-zinc-800/40 border border-zinc-800 p-4 rounded-xl text-left">
                    <h3 className="text-white font-semibold text-sm mb-1">
                        ⚡ Zod Validation
                    </h3>
                    <p className="text-zinc-400 text-xs">
                        Strict adherence to templates and instant feedback on
                        forms.
                    </p>
                </div>
                <div className="bg-zinc-800/40 border border-zinc-800 p-4 rounded-xl text-left">
                    <h3 className="text-white font-semibold text-sm mb-1">
                        📋 Full CRUD
                    </h3>
                    <p className="text-zinc-400 text-xs">
                        Create, edit, filter, and delete your tasks in real time.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
