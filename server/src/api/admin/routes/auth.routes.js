// Mounted at /api/v1/auth.
import express from "express";

import { loginHandler, getMe } from "../controllers/auth.controller.js";
import { authenticate } from "../../../middleware/authenticate.js";
import { validate } from "../../../middleware/validate.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { loginSchema } from "../validators/auth.validator.js";

const router = express.Router();

router.post("/login", validate(loginSchema), asyncHandler(loginHandler));
router.get("/me", authenticate, asyncHandler(getMe));

export default router;
