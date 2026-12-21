// Mounted at /api/v1/app/thing. Public example; add an app-user auth middleware for private endpoints.
import express from "express";

import { getPublishedThings } from "../controllers/thing.controller.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";

const router = express.Router();

router.get("/", asyncHandler(getPublishedThings));

export default router;
