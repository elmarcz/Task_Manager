import { useAuth } from "../../context/AuthContext";

//Components
import { Button } from "../ui";

function Navbar() {
    const { isAuthenticated, logout, user } = useAuth();

    return (
        <nav className="flex-none bg-zinc-900/80 backdrop-blur-md my-3 flex justify-between py-5 px-10 rounded-lg text-white items-center">
            <h1 className="text-2xl font-bold">
                <Button
                    to="/"
                    variant="link"
                    className="text-white font-bold hover:text-white hover:no-underline"
                >
                    Task Manager
                </Button>
            </h1>
            <ul className="flex gap-x-2 items-center">
                {isAuthenticated ? (
                    <>
                        <li className="text-zinc-400 font-medium mr-3">
                            Welcome{" "}
                            <span
                                key={user._id}
                                className="text-white font-semibold"
                            >
                                <Button
                                    to="/session"
                                    variant="link"
                                    className="text-white font-semibold hover:text-white"
                                >
                                    {user.username}
                                </Button>
                            </span>
                        </li>
                        <li>
                            <Button to="/add-task">Add Tasks</Button>
                        </li>
                        <li>
                            <Button
                                variant="danger"
                                onClick={() => {
                                    logout();
                                }}
                            >
                                Logout
                            </Button>
                        </li>
                    </>
                ) : (
                    <>
                        <li>
                            <Button to="/login" variant="ghost">
                                Enter
                            </Button>
                        </li>
                        <li>
                            <Button to="/register" variant="primary">
                                Register
                            </Button>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;
