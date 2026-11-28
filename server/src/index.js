import 'dotenv/config';

import app from "./app.js";
import { connectDB } from "./db.js";
import { PORT, NODE_ENV } from "./config/config.js"

// Initializes database connection first, then starts the HTTP server
async function main() {
    try {
        await connectDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`[SERVER: ${NODE_ENV}] Running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to initialize application:", error);
        process.exit(1);
    }
}

main()