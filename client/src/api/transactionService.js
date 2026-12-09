import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getTransactions() {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTIONS, {
    method: "GET",
  });

  return await response.json();
}

async function deleteTransaction(id) {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTION_BY_ID(id), {
    method: "DELETE",
  });

  return await response.json();
}

async function exportTransactions() {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTION_EXPORT, {
    method: "GET",
  });

  return await response.blob();
}

export { getTransactions, deleteTransaction, exportTransactions };
