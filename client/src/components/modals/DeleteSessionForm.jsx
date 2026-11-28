import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { verifySchema } from "../../../../shared/schemas/auth.schema.js";
import { handleServerErrors } from "../../utils/handleFormError.js";

import { Button, Input, FormErrorBanner } from "../../components/ui";
import { useSessions } from "../../context/SessionContext";

export default function DeleteSessionForm({modalState, onClose, logout}) {
    const {
        getSessions,
        deleteSessions,
        deleteSession,
    } = useSessions();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(verifySchema),
        mode: "onTouched", // Validates the fields when the user enters and exits them
    });

    const onSubmit = handleSubmit(async (values) => {
        try {
            if (modalState.allSessions) {
                await deleteSessions(values.password);

                onClose();
                getSessions();
                logout();
            } else {
                await deleteSession(modalState.session.id, values.password);
                onClose();

                if (modalState.session.isThisDevice) {
                    return logout();
                }

                getSessions();
            }
        } catch (error) {
            handleServerErrors(error, setError);
        }
    });

    return (
        <form
            className="bg-zinc-900 p-6 rounded-md border border-zinc-800 w-100 text-white"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(modalState.session);
            }}
            noValidate
        >
            <FormErrorBanner errors={errors} />

            <h2 className="text-lg font-bold mb-2">Confirm your password</h2>
            <p className="text-xs text-zinc-400 mb-4">
                For security reasons, please enter your password to log out.
            </p>

            <Input
                type="password"
                placeholder="Your password"
                registerName="password"
                register={register}
                errors={errors.password}
                className="border-zinc-700"
                required
            />

            <div className="flex justify-end gap-2 mt-4">
                <Button variant="ghost" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" isLoading={isSubmitting} variant="danger">
                    Confirm
                </Button>
            </div>
        </form>
    );
}
