import { useState, createContext, useEffect } from "react";
import {
  getSession,
  login as loginRequest,
  logout as logoutRequest,
} from "../api/authService";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getSession()
      .then((authenticated) => {
        if (isMounted) setIsAuthenticated(authenticated);
      })
      .catch((error) => {
        console.error("Session restore failed:", error);
        if (isMounted) setIsAuthenticated(false);
      })
      .finally(() => {
        if (isMounted) setIsAuthLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (credentials) => {
    const { isSuccess } = await loginRequest(credentials);
    setIsAuthenticated(isSuccess);
    return isSuccess;
  };

  const logout = async () => {
    await logoutRequest();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ login, logout, isAuthenticated, isAuthLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
