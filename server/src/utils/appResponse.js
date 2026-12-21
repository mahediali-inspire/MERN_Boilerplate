// One response shape for the app (mobile/public) API: { success, message, data? }.
export const appSuccess = (res, { statusCode = 200, message = "Success", data } = {}) =>
  res.status(statusCode).json({ success: true, message, ...(data === undefined ? {} : { data }) });

export const appError = (res, statusCode, message) =>
  res.status(statusCode).json({ success: false, message });
