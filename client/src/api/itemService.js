import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function getItems() {
  const response = await fetchApi(API_ENDPOINTS.ITEMS, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.ok) {
    const result = await response.json();
    return result.data;
  }
}

async function createItem(formData) {
  const response = await fetchApi(API_ENDPOINTS.ITEMS, {
    method: "POST",
    body: formData,
  });

  return await response.json();
}

async function updateItem(id, updatedItem) {
  const response = await fetchApi(API_ENDPOINTS.ITEM_BY_ID(id), {
    method: "PUT",
    body: updatedItem,
  });

  return await response.json();
}

async function deleteItem(id) {
  const response = await fetchApi(API_ENDPOINTS.ITEM_BY_ID(id), {
    method: "DELETE",
  });

  return await response.json();
}

export { getItems, createItem, updateItem, deleteItem };
