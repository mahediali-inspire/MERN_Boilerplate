import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
import { toast } from "../../lib/toast.js";

function Login() {
  const { t } = useTranslation();
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await login({ username, password });
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("auth.failed")));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-semibold">{t("auth.title")}</h1>
        <Input id="username" label={t("auth.username")} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        <Input id="password" type="password" label={t("auth.password")} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        <Button type="submit" className="w-full" disabled={submitting}>{t("auth.submit")}</Button>
      </form>
    </div>
  );
}

export default Login;
