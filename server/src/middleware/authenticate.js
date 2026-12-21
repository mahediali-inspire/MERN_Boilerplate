// Reads "Authorization: Bearer <token>" and loads the user into req.user.
import User from "../models/User.js";
import { verifyAccessToken } from "../utils/token.js";
import { unauthorizedResponse } from "../utils/adminResponse.js";

export const authenticate = async (req, res, next) => {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return unauthorizedResponse(res, "Authentication required");
  }

  try {
    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub);

    if (!user || !user.isActive) {
      return unauthorizedResponse(res, "Account not available");
    }

    req.user = user;

    return next();
  } catch {
    return unauthorizedResponse(res, "Invalid or expired token");
  }
};
