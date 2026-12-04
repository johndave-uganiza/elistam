import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getTransactions(token) {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTIONS, {
    method: "GET",
    token,
  });

  return await response.json();
}

async function deleteTransaction(id, token) {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTION_BY_ID(id), {
    method: "DELETE",
    token,
  });

  return await response.json();
}

async function exportTransactions(token) {
  const response = await fetchApi(API_ENDPOINTS.TRANSACTION_EXPORT, {
    method: "GET",
    token,
  });

  return await response.blob();
}

export { getTransactions, deleteTransaction, exportTransactions };
