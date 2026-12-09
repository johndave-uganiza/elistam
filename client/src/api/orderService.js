import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function createOrder(orderDetail) {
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
  });

  return await response.json();
}

async function addOrderDetail(orderId, orderDetail) {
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
  });

  return await response.json();
}

async function updateOrder(id, order) {
  const response = await fetchApi(API_ENDPOINTS.ORDER_BY_ID(id), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });

  return await response.json();
}

async function confirmOrder(id, paymentMethod) {
  const response = await fetchApi(API_ENDPOINTS.ORDER_BY_ID(id), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paymentMethod),
  });

  return await response.json();
}

async function getOrder() {
  const response = await fetchApi(API_ENDPOINTS.ORDERS, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await response.json();
}

export { createOrder, addOrderDetail, updateOrder, confirmOrder, getOrder };
