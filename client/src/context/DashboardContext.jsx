import { createContext, useCallback, useState } from "react";
import { getDashboardMetrics as fetchDashboardMetrics } from "../api/dashboardService";

const DashboardContext = createContext(null);

function DashboardProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardMetrics = useCallback(async () => {
    setIsLoading(true);
    try {
      return await fetchDashboardMetrics();
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <DashboardContext.Provider value={{ getDashboardMetrics, isLoading }}>
      {children}
    </DashboardContext.Provider>
  );
}

export { DashboardContext, DashboardProvider };
