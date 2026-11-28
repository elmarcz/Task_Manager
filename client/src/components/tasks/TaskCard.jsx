import days from "dayjs";
import utc from "dayjs/plugin/utc";

import { useTasks } from "../../context/TaskContext";

//Components
import { Button } from "../ui";

days.extend(utc);

function TaskCard({ task }) {
    const { deleteTask } = useTasks();

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg hover:border-zinc-700/80 transition-all group flex flex-col justify-between gap-4">
            {/* Header: Title and Buttons */}
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-zinc-100 leading-snug line-clamp-2">
                    {task.title}
                </h3>

                {/* Card actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                        variant="ghost"
                        size="sm"
                        to={`/tasks/${task.id}`}
                        className="text-zinc-400 hover:text-sky-400 px-2 py-1 h-8 text-xs"
                    >
                        Edit
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            deleteTask(task.id);
                            
                        }}
                        className="text-zinc-400 hover:text-red-400 hover:bg-red-500/10 px-2 py-1 h-8 text-xs"
                    >
                        Delete 
                    </Button>
                </div>
            </div>

            {/* Body: Description */}
            <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                {task.description || "Sin descripción."}
            </p>

            {/* Footer: Date */}
            <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500">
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
                    <span>{days(task.date).utc().format("DD/MM/YYYY")}</span>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
