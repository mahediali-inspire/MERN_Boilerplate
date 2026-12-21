// App (mobile/public) API: read-only, published rows only.
import { listThings } from "../../../services/thing.service.js";
import { appSuccess } from "../../../utils/appResponse.js";

export const getPublishedThings = async (req, res) =>
  appSuccess(res, { message: "Things fetched successfully", data: await listThings({ onlyPublished: true }) });
