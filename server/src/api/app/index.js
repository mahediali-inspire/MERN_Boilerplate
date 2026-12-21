// App (mobile/public) API (/api/v1/app).
import { Router } from "express";

import thingRoutes from "./routes/thing.routes.js";

const router = Router();

router.use("/thing", thingRoutes);

export default router;
