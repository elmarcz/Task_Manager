import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { updateSessionSchema } from "../../../../shared/schemas/session.schema.js";
import { handleServerErrors } from "../../utils/handleFormError.js";

import { Button, Input, FormErrorBanner } from "../../components/ui";
import { useSessions } from "../../context/SessionContext";

export default function EditSessionForm({ modalState, onClose }) {
    const { updateSession, getSessions } = useSessions();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(updateSessionSchema),
        mode: "onTouched", // Validates the fields when the user enters and exits them
    });

    const onSubmit = handleSubmit(async (values) => {
        try {
            await updateSession(modalState.session.id, values.name);

            onClose();
            getSessions();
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

            <h2 className="text-lg font-bold mb-2">Edit the session name</h2>
            <p className="text-xs text-zinc-400 mb-4">
                Enter the new session name.
            </p>

            <Input
                type="text"
                placeholder="The session name"
                registerName="name"
                register={register}
                errors={errors.name}
                className="border-zinc-700"
                required
            />

            <div className="flex justify-end gap-2 mt-4">
                <Button variant="ghost" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" isLoading={isSubmitting}>
                    Confirm
                </Button>
            </div>
        </form>
    );
}
