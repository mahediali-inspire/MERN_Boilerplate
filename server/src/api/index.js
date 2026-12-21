// /api router. Admin panel at /api/v1, app at /api/v1/app.
import { Router } from "express";

import adminRoutes from "./admin/index.js";
import appRoutes from "./app/index.js";

const router = Router();

// "/v1/app" first so the admin router never swallows it.
router.use("/v1/app", appRoutes);
router.use("/v1", adminRoutes);

export default router;
