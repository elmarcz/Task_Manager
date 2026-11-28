import { formatUserDTO } from "./user.dto.js";

// DTO (Data Transfer Object): A reusable function for formatting and cleaning the secure user data returned by the API.
export const formatTaskDTO = (task, extraData = {}) => {
    if (!task) return null;
    
    if(typeof task.user == "object"){
        task.user = formatUserDTO(task.user);
    }

    return {
        id: task._id,
        title: task.title,
        description: task.description,
        date: task.date,
        user: task.user,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
        ...extraData,
    };
};
