import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getProducts() {
  const response = await fetchApi(API_ENDPOINTS.PRODUCTS, {
    method: "GET",
  });

  return await response.json();
}

export { getProducts };
