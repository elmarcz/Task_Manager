//Components
import { Button } from "../components/ui";

function Page404({to = "/"}) {
    return (
        <div className="flex justify-center items-center h-screen text-white flex-col">
            <h1 className="text-3xl font-bold text-white">Page not found</h1>
            <Button to={to} className="mt-5">
                Go back
            </Button>
        </div>
    );
}

export default Page404;
