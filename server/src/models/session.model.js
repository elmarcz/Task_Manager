import { Schema, model } from "mongoose";

const sessionSchema = new Schema(
    {
        name: {
            type: String,
            trim: true,
            max: 30
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User", //The name of the collection this field refers to
            required: true,
        },
        refreshTokenHash: {
            type: String,
            required: true,
        },
        deviceInfo: {
            type: String,
        },
        ipAddress: {
            type: String,
        },
        location: {
            type: String,
        },
        tokenCreatedAt: {
            type: Date,
            default: Date.now,
        },
        tokenExpiresAt: {
            type: Date,
            required: true,
            index: { expires: 0 }, //Automatically delete the document when it expires
        },
    },
    {
        timestamps: true,
        toJSON: {
            // Strips sensitive and internal data when returning JSON documents to the client
            transform: (doc, ret) => {
                delete ret.__v;
                return ret;
            },
        },
    },
);

export default model("Session", sessionSchema);
