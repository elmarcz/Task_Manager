import { Schema, model } from "mongoose";

const taskSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            max: 100,
        },
        description: {
            type: String,
            required: true,
            trim: true,
            min: 1,
            max: 1000,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        user: {
            type: Schema.Types.ObjectId,
            ref: "User", //The name of the collection this field refers to
            required: true,
        },
    },
    {
        timestamps: true,
        toJSON: {
            transform: (doc, ret) => {
                delete ret.__v;
                return ret;
            },
        },
    },
);

export default model("Task", taskSchema);
