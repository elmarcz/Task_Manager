import { Routes, Route } from "react-router-dom";

// Context
import { AuthProvider } from "./context/AuthContext.jsx";
import { SessionProvider } from "./context/SessionContext.jsx";
import { TaskProvider } from "./context/TaskContext.jsx";

// Pages
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import TaskPage from "./pages/TaskPage.jsx";
import TaskFormPage from "./pages/TaskFormPage.jsx";
import Page404 from "./pages/404Page.jsx";
import Session from "./pages/SessionPage.jsx";

// Components
import ProtectedRoute from "./components/routes/ProtectedRoute.jsx";
import Navbar from "./components/layout/Navbar.jsx";

function App() {
    return (
        <AuthProvider>
            <SessionProvider>
                <TaskProvider>
                    <main className="min-h-screen h-auto w-screen pb-10 bg-zinc-900 text-white flex flex-col select-none">
                        <Navbar />

                        <Routes>
                            <Route path="/" element={<HomePage />} />

                            {/*Protecting login routes from autenticated users*/}
                            <Route
                                element={
                                    <ProtectedRoute
                                        requireAuth={false}
                                        redirectTo={"/tasks"}
                                    />
                                }
                            >
                                <Route path="/login" element={<LoginPage />} />
                                <Route
                                    path="/register"
                                    element={<RegisterPage />}
                                />
                            </Route>

                            {/*Protecting private routes from unautenticated users*/}
                            <Route
                                element={
                                    <ProtectedRoute
                                        requireAuth={true}
                                        redirectTo={"/login"}
                                    />
                                }
                            >
                                <Route path="/session" element={<Session />} />
                                <Route path="/tasks" element={<TaskPage />} />
                                <Route
                                    path="/add-task"
                                    element={<TaskFormPage />}
                                />
                                <Route
                                    path="/tasks/:id"
                                    element={<TaskFormPage />}
                                />
                            </Route>

                            <Route path="*" element={<Page404 to="/tasks" />} />
                        </Routes>
                    </main>
                </TaskProvider>
            </SessionProvider>
        </AuthProvider>
    );
}

export default App;
