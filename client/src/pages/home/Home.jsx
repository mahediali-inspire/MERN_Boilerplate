import { useTranslation } from "react-i18next";

import PageHeader from "../../components/shared/PageHeader.jsx";
import { useAuth } from "../../hooks/useAuth.js";

function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return <PageHeader title={`${t("home.welcome")}, ${user.username}`} />;
}

export default Home;
