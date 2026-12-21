// Last middleware: everything passed to next(err) ends here.
import { env } from "../config/env.js";

// eslint-disable-next-line no-unused-vars
export const errorHandler = (error, req, res, next) => {
  // Duplicate key from a unique index.
  if (error.code === 11000) {
    return res.status(409).json({ success: false, message: "Already exists" });
  }

  const status = error.status ?? 500;

  if (status >= 500) {
    console.error(error);
  }

  return res.status(status).json({
    success: false,
    message: status >= 500 && env.isProduction ? "Internal server error" : error.message,
  });
};
