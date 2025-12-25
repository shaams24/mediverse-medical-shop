import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import "express-async-errors";
import { json } from "express";

import authRoutes from "./routes/authRoutes";
import medicineRoutes from "./routes/medicineRoutes";
import cartRoutes from "./routes/cartRoutes";
import orderRoutes from "./routes/orderRoutes";
import uploadRoutes from "./routes/uploadRoutes";
import { errorHandler, notFound } from "./middleware/errorMiddleware";
import { graphqlHTTP } from "express-graphql";
import { schema, rootValue } from "./graphql/schema";

export const app = express();

// CORS configuration - Allow frontend origin and GraphiQL
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or GraphiQL)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      process.env.FRONTEND_URL || "http://localhost:5173",
      "http://localhost:5000" // Allow GraphiQL from same origin
    ];
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all in development
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"]
}));

// Configure helmet to allow GraphiQL
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false // Disable CSP for GraphiQL
}));
app.use(morgan("dev"));
app.use(json());

// static for uploaded prescriptions
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/", (_req, res) => {
  res.json({ message: "MediVerse API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

// Optional GraphQL endpoint
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: process.env.NODE_ENV !== "production" // Enable GraphiQL in development
  })
);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);
