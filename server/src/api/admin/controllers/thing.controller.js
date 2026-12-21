// Admin CRUD for Thing. Read input from req.validated, answer through adminResponse.
import { listThings, createThing, updateThing, deleteThing } from "../../../services/thing.service.js";
import { successResponse, notFoundResponse } from "../../../utils/adminResponse.js";

export const getAllThings = async (req, res) =>
  successResponse(res, { message: "Things fetched successfully", data: await listThings() });

export const createThingHandler = async (req, res) =>
  successResponse(res, {
    statusCode: 201,
    message: "Thing created successfully",
    data: await createThing(req.validated.body),
  });

export const updateThingHandler = async (req, res) => {
  const thing = await updateThing(req.validated.params.thingId, req.validated.body);

  if (!thing) return notFoundResponse(res, "Thing not found");

  return successResponse(res, { message: "Thing updated successfully", data: thing });
};

export const deleteThingHandler = async (req, res) => {
  const thing = await deleteThing(req.validated.params.thingId);

  if (!thing) return notFoundResponse(res, "Thing not found");

  return successResponse(res, { message: "Thing deleted successfully" });
};
