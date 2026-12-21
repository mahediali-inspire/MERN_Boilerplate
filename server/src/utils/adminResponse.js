// One response shape for the admin API: { success, message, data? }.
const send = (res, statusCode, success, message, extra = {}) =>
  res.status(statusCode).json({ success, message, ...extra });

export const successResponse = (res, { statusCode = 200, message = "Success", data } = {}) =>
  send(res, statusCode, true, message, data === undefined ? {} : { data });

export const badRequestResponse = (res, message = "Bad request") => send(res, 400, false, message);
export const unauthorizedResponse = (res, message = "Unauthorized") => send(res, 401, false, message);
export const forbiddenResponse = (res, message = "Forbidden") => send(res, 403, false, message);
export const notFoundResponse = (res, message = "Not found") => send(res, 404, false, message);
