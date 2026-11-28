import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Session from "../models/session.model.js";
import User from "../models/user.model.js";

import { createError } from "../libs/httpError.js";
import { SESSION_MESSAGES as SM, AUTH_MESSAGES as AM } from "../constants/messages.js";
import { formatSessionDTO } from "../dtos/session.dto.js";

// Routes
export const getSessions = async (req, res) => {
    const sessions = await Session.find({
        userId: req.user.id,
    }).lean(); //Returning a JS object

    res.json(sessions.map(session => {
        return formatSessionDTO(session);
    }));
};

export const getSession = async (req, res) => {
    const { id } = req.params;
    if (!id) createError(SM.MISSING_ID, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(SM.NOT_FOUND, 400);

    const session = await Session.findOne({
        _id: id,
        userId: req.user.id, // Only allows the user to see their own tasks
    }).lean(); //Returning a JS object

    if (!session) createError(SM.NOT_FOUND, 404);

    res.json(formatSessionDTO(session));
};

export const deleteSession = async (req, res) => {
    const { id } = req.params;
    const { password } = req.body;

    if (!id) createError(SM.MISSING_ID, 400);
    if (!password) createError(AM.INVALID_CREDENTIALS, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(SM.NOT_FOUND, 400);

    //Checking user password
    const userFound = await User.findById(req.user.id).lean();
    if (!userFound) createError(AM.USER_NOT_FOUND, 400);

    const isMatch = await bcrypt.compare(password, userFound.password);
    if (!isMatch) createError(AM.INVALID_CREDENTIALS, 400);

    //Deleting session
    const session = await Session.findOneAndDelete({
        _id: id,
        userId: req.user.id, // Only allows the user to delete their own sessions
    });
    if (!session) createError(SM.NOT_FOUND, 404);

    return res.sendStatus(204);
};

export const deleteAllSessions = async (req, res) => {
    const { password } = req.body;
    if (!password) createError(AM.INVALID_CREDENTIALS, 400);

    //Checking user password
    const userFound = await User.findById(req.user.id).lean();
    if (!userFound) createError(AM.USER_NOT_FOUND, 400);

    const isMatch = await bcrypt.compare(password, userFound.password);
    if (!isMatch) createError(AM.INVALID_CREDENTIALS, 400);

    //Deleting session
    const session = await Session.deleteMany({
        userId: req.user.id, // Only allows the user to delete their own sessions
    });
    if (!session) createError(SM.NOT_FOUND, 404);

    return res.sendStatus(204);
};

export const updateSessionName = async (req, res) => {
    const { name } = req.body;
    const { id } = req.params;

    if (!id) createError(SM.MISSING_ID, 400);
    if (!name) createError(SM.MISSING_NAME, 400);

    if (!mongoose.Types.ObjectId.isValid(id)) createError(SM.NOT_FOUND, 400);

    const session = await Session.findOneAndUpdate(
        {
            _id: id,
            userId: req.user.id, // Only allows the user to update their own tasks
        },
        {
            name: name
        },
        { returnDocument: "after" },
    ).lean(); //Returning a JS object
    if (!session) createError(SM.NOT_FOUND, 404);

    res.json(formatSessionDTO(session));
};