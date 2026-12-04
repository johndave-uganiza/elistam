import { createContext, useCallback, useState } from "react";
import { getDashboardMetrics as fetchDashboardMetrics } from "../api/dashboardService";

const DashboardContext = createContext(null);

function DashboardProvider({ children }) {
  const token = localStorage.getItem("token");
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardMetrics = useCallback(async () => {
    setIsLoading(true);
    try {
      return await fetchDashboardMetrics(token);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  return (
    <DashboardContext.Provider value={{ getDashboardMetrics, isLoading }}>
      {children}
    </DashboardContext.Provider>
  );
}

export { DashboardContext, DashboardProvider };
