import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getItems(token) {
  const response = await fetchApi(API_ENDPOINTS.ITEMS, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    token,
  });

  if (response.ok) {
    const result = await response.json();
    return result.data;
  }
}

async function createItem(formData, token) {
  const response = await fetchApi(API_ENDPOINTS.ITEMS, {
    method: "POST",
    body: formData,
    token,
  });

  return await response.json();
}

async function updateItem(id, updatedItem, token) {
  const response = await fetchApi(API_ENDPOINTS.ITEM_BY_ID(id), {
    method: "PUT",
    body: updatedItem,
    token,
  });

  return await response.json();
}

async function deleteItem(id, token) {
  const response = await fetchApi(API_ENDPOINTS.ITEM_BY_ID(id), {
    method: "DELETE",
    token,
  });

  return await response.json();
}

export { getItems, createItem, updateItem, deleteItem };
