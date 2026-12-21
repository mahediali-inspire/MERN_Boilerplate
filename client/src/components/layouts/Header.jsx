import { useTranslation } from "react-i18next";

import Button from "../ui/Button.jsx";
import { useAuth } from "../../hooks/useAuth.js";

function Header() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-end gap-3 border-b border-slate-200 bg-white px-6 py-3">
      <span className="text-sm text-slate-600">{user.username}</span>
      <Button variant="secondary" onClick={logout}>{t("common.logout")}</Button>
    </header>
  );
}

export default Header;
