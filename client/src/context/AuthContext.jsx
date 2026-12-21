// Holds the signed-in user. Restores the session from the saved token when the page loads.
import { useCallback, useEffect, useMemo, useState } from "react";

import { AuthContext } from "./contexts.js";
import { getMe, loginRequest } from "../api/auth.api.js";
import { clearToken, loadToken, saveToken } from "../utils/tokenSession.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(loadToken()));

  useEffect(() => {
    if (!loadToken()) return;

    getMe()
      .then((response) => setUser(response.data))
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);

    saveToken(response.data.accessToken);
    setUser(response.data.user);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
