// Renders its children only when the user has the permission: <Can permission="thing.create">...</Can>
import { usePermission } from "../../hooks/usePermission.js";

function Can({ permission, children }) {
  return usePermission(permission) ? children : null;
}

export default Can;
