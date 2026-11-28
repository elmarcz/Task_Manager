import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";

import { handleServerErrors } from "../utils/handleFormError.js";
import { createTaskSchema } from "../../../shared/schemas/task.schema.js";

//Components
import { useTasks } from "../context/TaskContext";
import { Button, Input, FormErrorBanner, Textarea } from "../components/ui";

dayjs.extend(utc);

function TaskFormPage() {
    const [taskError, setTaskError] = useState(null);
    const { createTask, getTask, updateTask } = useTasks();
    const navigate = useNavigate();
    const params = useParams();
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(createTaskSchema),
        mode: "onTouched", // Validates the fields when the user enters and exits them
    });

    useEffect(() => {
        async function loadTask() {
            try {
                if (params.id) {
                    const task = await getTask(params.id);

                    // Si getTask devolvió null o no existe la tarea
                    if (!task) {
                        setTaskError("Task not found");
                        return;
                    }

                    // Set the values and format the date from the database
                    reset({
                        title: task.title,
                        description: task.description,
                        date: dayjs(task.date).utc().format("YYYY-MM-DD"),
                    });
                } else {
                    // We clear the fields for task creation mode
                    reset({
                        title: "",
                        description: "",
                        date: "",
                    });
                }
            } catch (error) {
                setTaskError("Failed to load task from database");
            }
        }

        loadTask();
    }, [params.id]); // We specifically target params.id

    if (taskError) {
        return (
            <div className="flex justify-center items-center h-screen text-white flex-col">
                <h1 className="text-3xl font-bold text-white">{taskError}</h1>
                <Button to="/tasks" className="mt-5">Go back</Button>
            </div>
        );
    }

    const onSubmit = handleSubmit(async (data) => {
        const dataValid = {
            ...data,
            //date: data.date ? dayjs(data.date).toISOString() : undefined,
            date: data.date ? data.date : undefined
        };

        // If there is an “id” parameter, it is ‘editTask’; if there is no “id,” it is “createTask”
        try {
            if (params.id) {
                await updateTask(params.id, dataValid);
            } else {
                await createTask(dataValid);
            }

            navigate("/tasks");
        } catch (error) {
            handleServerErrors(error, setError);
        }
    });

    return (
        <div className="h-screen flex justify-center items-center flex-col">
            <h1 className="text-4xl font-bold text-center">
                {params.id ? "Edit a Task" : "Add a new Task"}
            </h1>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg   group flex flex-col justify-between gap-4 my-8 max-w-md min-w-md">
                <form onSubmit={onSubmit} noValidate>
                    <FormErrorBanner errors={errors} />

                    <Input
                        type="text"
                        label="Title"
                        placeholder="Title"
                        registerName="title"
                        register={register}
                        errors={errors.title}
                        className="w-full bg-none border border-zinc-800 px-4 py-2 rounded-md"
                        autoFocus
                    />

                    <Textarea
                        rows="3"
                        label="Description"
                        placeholder="Description"
                        registerName="description"
                        register={register}
                        errors={errors.description}
                        className="w-full bg-none border border-zinc-800 px-4 py-2 rounded-md min-h-25"
                    ></Textarea>

                    <Input
                        type="date"
                        label="Date"
                        placeholder="Date"
                        registerName="date"
                        register={register}
                        errors={errors.date}
                        className="w-full bg-none border border-zinc-800 px-4 py-2 rounded-md"
                        size="lg"
                    />

                    <Button
                        variant="primary"
                        type="submit"
                        className="py-2 my-3 rounded-md w-full"
                        isLoading={isSubmitting}
                    >
                        Save
                    </Button>
                </form>
            </div>
        </div>
    );
}

export default TaskFormPage;
