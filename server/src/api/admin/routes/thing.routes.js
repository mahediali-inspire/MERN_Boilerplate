// Mounted at /api/v1/thing.
// Order on every route: authenticate > authorize > (upload) > validate > asyncHandler(controller).
// Fixed paths (e.g. "/reorder") must be declared BEFORE "/:thingId" or they are read as an id.
import express from "express";

import {
  getAllThings,
  createThingHandler,
  updateThingHandler,
  deleteThingHandler,
} from "../controllers/thing.controller.js";
import { authenticate } from "../../../middleware/authenticate.js";
import { authorize } from "../../../middleware/authorize.js";
import { validate } from "../../../middleware/validate.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { thingIdParamSchema, createThingSchema, updateThingSchema } from "../validators/thing.validator.js";

const router = express.Router();

router.get("/", authenticate, authorize("thing.read"), asyncHandler(getAllThings));

router.post("/", authenticate, authorize("thing.create"), validate(createThingSchema), asyncHandler(createThingHandler));

router.patch(
  "/:thingId",
  authenticate,
  authorize("thing.update"),
  validate(thingIdParamSchema, "params"),
  validate(updateThingSchema),
  asyncHandler(updateThingHandler),
);

router.delete(
  "/:thingId",
  authenticate,
  authorize("thing.delete"),
  validate(thingIdParamSchema, "params"),
  asyncHandler(deleteThingHandler),
);

export default router;
