import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuth } from "../context/AuthContext";
import { loginSchema } from "../../../shared/schemas/auth.schema.js";
import { handleServerErrors } from "../utils/handleFormError.js";

//Components
import { Button, FormErrorBanner, Input} from "../components/ui";

export default function LoginPage() {
    const { signin } = useAuth();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: "onTouched", // Validates the fields when the user enters and exits them
    });

    const onSubmit = handleSubmit(async (values) => {
        try {
            await signin(values);
        } catch (error) {
            handleServerErrors(error, setError);
        }
    });

    return (
        <form
            onSubmit={onSubmit}
            noValidate
            className="flex items-center justify-center bg-[url('https://img.magnific.com/free-vector/abstract-blue-light-pipe-speed-zoom-black-background-technology_1142-10227.jpg')] bg-cover h-screen bg-center min-h-screen"
        >
            <div className="bg-zinc-800 max-w-md w-full p-10 rounded-md text-white">
                <h1 className="text-3xl font-bold text-center">Login</h1>

                <FormErrorBanner errors={errors} />

                <Input
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                    registerName="email"
                    register={register}
                    errors={errors.email}
                />

                <Input
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    name="password"
                    registerName="password"
                    register={register}
                    errors={errors.password}
                />

                <Button
                    variant="primary"
                    type="submit"
                    size="md"
                    isLoading={isSubmitting}
                    className="w-full mt-6"
                >
                    Login
                </Button>

                <p className="mt-6 text-center text-sm text-zinc-400">
                    Don't have an account?{" "}
                    <Button
                        variant="link"
                        className="no-underline text-sky-400 hover:text-sky-300 hover:underline transition-colors"
                        size="sm"
                        to="/register"
                    >
                        Sign Up
                    </Button>
                </p>
            </div>
        </form>
    );
}
