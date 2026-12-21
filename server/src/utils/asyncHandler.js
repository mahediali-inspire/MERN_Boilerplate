// Forwards a rejected promise from an async route handler to the error middleware.
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
