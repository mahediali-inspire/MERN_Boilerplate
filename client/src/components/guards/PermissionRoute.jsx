// Blocks a page when the user lacks the permission.
import { Outlet } from "react-router-dom";

import { usePermission } from "../../hooks/usePermission.js";

function PermissionRoute({ permission }) {
  const allowed = usePermission(permission);

  return allowed ? <Outlet /> : <div className="p-8">You do not have access to this page.</div>;
}

export default PermissionRoute;
