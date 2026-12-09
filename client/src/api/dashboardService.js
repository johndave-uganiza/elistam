import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getDashboardMetrics() {
  const response = await fetchApi(API_ENDPOINTS.DASHBOARD, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`Dashboard request failed (${response.status})`);
  }

  return await response.json();
}

export { getDashboardMetrics };
