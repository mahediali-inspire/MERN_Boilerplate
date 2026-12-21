// Permission checks. Run after authenticate. The server is the source of truth; the UI only hides buttons.
import { forbiddenResponse, unauthorizedResponse } from "../utils/adminResponse.js";
import { hasPermission } from "../utils/permissions.js";

const guard = (check) => (...required) => (req, res, next) => {
  if (!req.user) {
    return unauthorizedResponse(res, "Authentication required");
  }

  if (!check(required, (permission) => hasPermission(req.user, permission))) {
    return forbiddenResponse(res, "You do not have permission to perform this action");
  }

  return next();
};

// Needs ALL listed permissions.
export const authorize = guard((required, has) => required.every(has));

// Needs ANY of the listed permissions.
export const authorizeAny = guard((required, has) => required.some(has));
