import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function createOrder(orderDetail, token) {
  const { itemId, name, description, price, quantity, image } = orderDetail;
  const payload = {
    date: null,
    orderDetails: [
      {
        itemId,
        name,
        description,
        price,
        quantity,
        image,
      },
    ],
  };
  const response = await fetchApi(API_ENDPOINTS.ORDERS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    token,
  });

  return await response.json();
}

async function addOrderDetail(orderId, orderDetail, token) {
  const { itemId, name, description, price, quantity, image } = orderDetail;
  const payload = {
    itemId,
    name,
    description,
    price,
    quantity,
    image,
  };
  const response = await fetchApi(API_ENDPOINTS.ORDER_DETAILS(orderId), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    token,
  });

  return await response.json();
}

async function updateOrder(id, order, token) {
  const response = await fetchApi(API_ENDPOINTS.ORDER_BY_ID(id), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
    token,
  });

  return await response.json();
}

async function confirmOrder(id, paymentMethod, token) {
  const response = await fetchApi(API_ENDPOINTS.ORDER_BY_ID(id), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paymentMethod),
    token,
  });

  return await response.json();
}

async function getOrder(token) {
  const response = await fetchApi(API_ENDPOINTS.ORDERS, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    token,
  });

  return await response.json();
}

export { createOrder, addOrderDetail, updateOrder, confirmOrder, getOrder };
