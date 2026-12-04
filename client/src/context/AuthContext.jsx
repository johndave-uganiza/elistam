import { useState, createContext } from "react";
import { login as loginRequest } from "../api/authService";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const isTokenValid = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));

      return payload?.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return isTokenValid(localStorage.getItem("token"));
  });

  const login = async (credentials) => {
    try {
      const { isSuccess, data } = await loginRequest(credentials);

      if (isSuccess && data?.token) {
        const isAuthenticated = isTokenValid(data.token);

        if (isAuthenticated) {
          localStorage.setItem("token", data.token);
          setIsAuthenticated(isAuthenticated);
        }
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ login, isAuthenticated, setIsAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
