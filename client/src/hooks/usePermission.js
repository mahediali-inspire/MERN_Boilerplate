// "*" (super admin) passes every check. Hiding a button is cosmetic: the server still enforces permissions.
import { useAuth } from "./useAuth.js";

export const usePermission = (permission) => {
  const { user } = useAuth();

  return Boolean(user) && (user.permissions.includes("*") || user.permissions.includes(permission));
};
