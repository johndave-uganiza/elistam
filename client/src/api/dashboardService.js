import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getDashboardMetrics(token) {
  const response = await fetchApi(API_ENDPOINTS.DASHBOARD, {
    method: "GET",
    token,
  });

  if (!response.ok) {
    throw new Error(`Dashboard request failed (${response.status})`);
  }

  return await response.json();
}

export { getDashboardMetrics };
