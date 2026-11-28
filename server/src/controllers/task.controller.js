import mongoose from "mongoose"
import Task from "../models/task.model.js";

import { createError } from "../libs/httpError.js";
import { TASK_MESSAGES as TM, AUTH_MESSAGES as AM } from "../constants/messages.js";
import { formatTaskDTO } from "../dtos/task.dto.js";

export const getTasks = async (req, res) => {    
    const tasks = await Task.find({
        user: req.user.id,
    }).lean(); //Returning a JS object
    
    /*  Only if task is "public"
        .populate("user", "username email") // Optional projection to avoid including unnecessary data
    */
        
    res.json(tasks.map(task => {
        return formatTaskDTO(task);
    }));
};

export const createTask = async (req, res) => {
    const { title, description, date } = req.body;
    if(!title || !description) createError(TM.MISSING_CONTENT, 400);

    const newTask = new Task({
        title: title,
        description: description,
        date: date,
        user: req.user.id,
    }); //Returning a JS object

    const savedTask = await newTask.save();
    res.json(formatTaskDTO(savedTask.toObject()));
};

export const getTask = async (req, res) => {
    const {id} = req.params;
    if(!id) createError(TM.MISSING_CONTENT, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(TM.NOT_FOUND, 400);

    const task = await Task.findOne({
        _id: id,
        user: req.user.id, // Only allows the user to see their own tasks
    }).lean(); //Returning a JS object

    if (!task) createError(TM.NOT_FOUND, 404);

    res.json(formatTaskDTO(task));
};

export const deleteTask = async (req, res) => {
    const {id} = req.params;

    if(!id) createError(TM.MISSING_CONTENT, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(TM.NOT_FOUND, 400);

    const task = await Task.findOneAndDelete({
        _id: id,
        user: req.user.id, // Only allows the user to delete their own tasks
    });
    if (!task) createError(TM.NOT_FOUND, 404);

    return res.sendStatus(204);
};

export const updateTask = async (req, res) => {
    const { title, description, date } = req.body;
    const {id} = req.params;

    if(!id) createError(TM.MISSING_CONTENT, 400);
    if(!title || !description) createError(TM.MISSING_CONTENT, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(TM.NOT_FOUND, 400);

    const task = await Task.findOneAndUpdate(
        {
            _id: id,
            user: req.user.id, // Only allows the user to update their own tasks
        },
        {
            title: title,
            description: description,
            date: date,
        },
        { returnDocument: "after" },
    ).lean(); //Returning a JS object
    if (!task) createError(TM.NOT_FOUND, 404);

    res.json(formatTaskDTO(task));
};
