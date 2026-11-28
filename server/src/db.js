import { connect } from "mongoose";
import { DB_URI } from "./config/config.js";

export const connectDB = async () => {
    try {
        await connect(DB_URI);
        console.log("DB connected");
    } catch (error) {
        console.error("Failed to connect to db:", error);
        process.exit(1);
    }
};
