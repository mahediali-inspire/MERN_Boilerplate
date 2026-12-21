// "*" means every permission (super admin).
export const hasPermission = (user, permission) =>
  Boolean(user) && (user.permissions.includes("*") || user.permissions.includes(permission));
