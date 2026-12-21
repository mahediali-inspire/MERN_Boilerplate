// Builds the Express app (no listening; see server.js). Middleware order matters.
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import apiRoutes from "./api/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientUrls, credentials: true }));
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => res.json({ success: true, message: "API is running" }));

app.use("/api", apiRoutes);

// Last: unmatched requests become a 404, then everything passed to next(err) is answered.
app.use(notFound);
app.use(errorHandler);

export default app;
