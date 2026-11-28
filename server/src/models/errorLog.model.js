import { Schema, model } from "mongoose";

const errorLogSchema = new Schema(
    {
        message: {
            type: String,
            required: true,
            trim: true,
        },
        stack: {
            type: String,
            default: null, // Will save the exact line and file where the error occurred
        },
        path: {
            type: String,
            required: true,
            trim: true,
        },
        method: {
            type: String,
            required: true,
            uppercase: true,
        },
        statusCode: {
            type: Number,
            required: true,
            default: 500,
        },
        user: {
            type: Schema.Types.ObjectId,
            ref: "User", //The name of the collection this field refers to
            required: false,
            default: null,
        },
        ip: {
            type: String,
            default: null,
        },
        userAgent: {
            type: String,
            default: null,
        },
        environment: {
            type: String,
            enum: ["production", "staging", "development"],
            default: process.env.NODE_ENV || "development",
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

//TTL INDEX: Automatically deletes logs after 30 days (2,592,000 seconds)
errorLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

//COMPOSITE INDEX: To quickly filter recent errors in your dashboard or queries
errorLogSchema.index({ statusCode: 1, createdAt: -1 });

export default model("ErrorLog", errorLogSchema);
