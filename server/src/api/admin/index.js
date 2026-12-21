// Admin panel API (/api/v1). One line per feature.
import { Router } from "express";

import authRoutes from "./routes/auth.routes.js";
import thingRoutes from "./routes/thing.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/thing", thingRoutes);

export default router;
