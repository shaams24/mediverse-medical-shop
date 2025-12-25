"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
require("express-async-errors");
const express_2 = require("express");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const medicineRoutes_1 = __importDefault(require("./routes/medicineRoutes"));
const cartRoutes_1 = __importDefault(require("./routes/cartRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
const uploadRoutes_1 = __importDefault(require("./routes/uploadRoutes"));
const errorMiddleware_1 = require("./middleware/errorMiddleware");
const express_graphql_1 = require("express-graphql");
const schema_1 = require("./graphql/schema");
exports.app = (0, express_1.default)();
// CORS configuration - Allow frontend origin
exports.app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
exports.app.use((0, helmet_1.default)({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));
exports.app.use((0, morgan_1.default)("dev"));
exports.app.use((0, express_2.json)());
// static for uploaded prescriptions
exports.app.use("/uploads", express_1.default.static(path_1.default.join(__dirname, "..", "uploads")));
exports.app.get("/", (_req, res) => {
    res.json({ message: "MediVerse API is running" });
});
exports.app.use("/api/auth", authRoutes_1.default);
exports.app.use("/api/medicines", medicineRoutes_1.default);
exports.app.use("/api/cart", cartRoutes_1.default);
exports.app.use("/api/orders", orderRoutes_1.default);
exports.app.use("/api/upload", uploadRoutes_1.default);
// Optional GraphQL endpoint
exports.app.use("/graphql", (0, express_graphql_1.graphqlHTTP)({
    schema: schema_1.schema,
    rootValue: schema_1.rootValue,
    graphiql: true
}));
// 404 + error handlers
exports.app.use(errorMiddleware_1.notFound);
exports.app.use(errorMiddleware_1.errorHandler);
