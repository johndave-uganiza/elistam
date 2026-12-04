import { useContext, useEffect, useState } from "react";
import { DashboardContext } from "../context/DashboardContext";

const initialMetrics = {
  revenue: 0,
  cogs: 0,
  grossProfit: 0,
  netProfit: 0,
  operatingExpenses: 0,
  stockAmount: 0,
};

function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }

  const { getDashboardMetrics, isLoading } = context;
  const [metrics, setMetrics] = useState(initialMetrics);
  const [monthlyFinancials, setMonthlyFinancials] = useState([]);
  const [stockAlerts, setStockAlerts] = useState([]);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const fetchDashboardMetrics = async () => {
      try {
        const response = await getDashboardMetrics();
        const data = response?.data ?? response ?? {};

        setMetrics({
          revenue: Number(data.revenue) || 0,
          cogs: Number(data.cogs) || 0,
          grossProfit: Number(data.grossProfit) || 0,
          netProfit: Number(data.netProfit) || 0,
          operatingExpenses: Number(data.operatingExpenses) || 0,
          stockAmount: Number(data.stockAmount) || 0,
        });
        setMonthlyFinancials(data.monthlyFinancials ?? []);
        setStockAlerts(data.stockAlerts ?? []);
        setYear(Number(data.year) || new Date().getFullYear());
      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboardMetrics();
  }, [getDashboardMetrics]);

  return { metrics, monthlyFinancials, stockAlerts, year, isLoading };
}

export default useDashboard;
