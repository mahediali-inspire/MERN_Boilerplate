// Navigation. Add one entry per page; `permission` hides it from users who cannot open the page.
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { usePermission } from "../../hooks/usePermission.js";

const ITEMS = [
  { to: "/", label: "home.title", permission: null },
  { to: "/things", label: "thing.title", permission: "thing.read" },
];

function SidebarLink({ item }) {
  const { t } = useTranslation();
  const allowed = usePermission(item.permission ?? "");
  const visible = item.permission === null || allowed;

  if (!visible) return null;

  return (
    <NavLink
      to={item.to}
      end
      className={({ isActive }) => `block rounded px-3 py-2 text-sm ${isActive ? "bg-slate-900 text-white" : "hover:bg-slate-200"}`}
    >
      {t(item.label)}
    </NavLink>
  );
}

function Sidebar() {
  return (
    <aside className="w-56 shrink-0 space-y-1 border-r border-slate-200 bg-white p-4">
      <div className="mb-4 text-lg font-bold">Project_name</div>
      {ITEMS.map((item) => (
        <SidebarLink key={item.to} item={item} />
      ))}
    </aside>
  );
}

export default Sidebar;
