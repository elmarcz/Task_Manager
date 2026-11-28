import { useEffect } from "react";
import { Link } from "react-router-dom";

import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/tasks/TaskCard";

function TaskPage() {
    const { getTasks, tasks } = useTasks();

    useEffect(() => {
        getTasks();
    }, []);

    if(tasks.length == 0) return (
        <div className="h-screen flex justify-center items-center flex-col">
            <h1 className="text-4xl">No tienes tareas</h1>
            <Link to="/add-task" className="bg-indigo-500 px-3 py-2 rounded-md w-fit my-5">Crear Una!</Link>
        </div>
    )

    return <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-12 md:px-16 py-6 w-full">
        {
            tasks.map(task => (
                <TaskCard task={task} key={task.id}/>
            ))
        }
        </div>;
}

export default TaskPage;
