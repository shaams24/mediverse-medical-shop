"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const http_1 = __importDefault(require("http"));
const app_1 = require("./app");
const mongoose_1 = __importDefault(require("mongoose"));
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mediverse";
const server = http_1.default.createServer(app_1.app);
mongoose_1.default
    .connect(MONGO_URI)
    .then(() => {
    console.log("MongoDB connected");
    server.listen(PORT, () => {
        console.log(`\n✅ Server running on port ${PORT}\n`);
        console.log("🌐 Available URLs:");
        console.log(`   📍 API Base:     http://localhost:${PORT}`);
        console.log(`   🔷 GraphQL:      http://localhost:${PORT}/graphql`);
        console.log(`   📚 API Docs:      http://localhost:${PORT}/api/medicines`);
        console.log(`\n💡 Tip: Open http://localhost:${PORT}/graphql in your browser to use GraphiQL\n`);
        // Automatically open browser (Windows)
        if (process.platform === 'win32') {
            const { exec } = require('child_process');
            setTimeout(() => {
                exec(`start http://localhost:${PORT}/graphql`, (error) => {
                    if (error) {
                        console.log(`   (Browser didn't open automatically. Copy the URL above)`);
                    }
                    else {
                        console.log(`   🚀 Browser opened automatically!`);
                    }
                });
            }, 1000);
        }
    });
})
    .catch((err) => {
    console.error("Mongo connection error:", err);
    process.exit(1);
});
