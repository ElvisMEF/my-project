import express from "express";
import "dotenv/config";
import * as Sentry from "@sentry/node";
import { PrismaClient } from "@prisma/client";
import { errorHandler } from "./middleware/error.middleware.js";
import { requestLogger } from "./middleware/request-logger.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const prisma = new PrismaClient();

// Initialize Sentry before any middleware
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  integrations: [
    new Sentry.Integrations.Http({ tracing: true }),
    new Sentry.Integrations.Express({ app }),
  ],
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV || "development",
});

// Middleware
app.use(Sentry.Handlers.requestHandler()); // Sentry request handler first
app.use(requestLogger);
app.use(express.json());

// Routes
app.use("/login", authRoutes);
app.use("/users", userRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Sentry error handler
app.use(Sentry.Handlers.errorHandler());

// Custom error handler - must be last
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// Graceful shutdown
const shutdown = async () => {
  await prisma.$disconnect();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
