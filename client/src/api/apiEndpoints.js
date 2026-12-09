import { API_BASE_URL } from "../config/api";

const API_ROOT = `${API_BASE_URL}/api`;

const API_ENDPOINTS = Object.freeze({
  AUTH_LOGIN: `${API_ROOT}/auth/login`,
  AUTH_SESSION: `${API_ROOT}/auth/session`,
  AUTH_LOGOUT: `${API_ROOT}/auth/logout`,
  DASHBOARD: `${API_ROOT}/dashboard`,
  ITEMS: `${API_ROOT}/item`,
  ITEM_BY_ID: (id) => `${API_ROOT}/item/${id}`,
  ORDERS: `${API_ROOT}/order`,
  ORDER_BY_ID: (id) => `${API_ROOT}/order/${id}`,
  ORDER_DETAILS: (orderId) => `${API_ROOT}/order/${orderId}/details`,
  PRODUCTS: `${API_ROOT}/product`,
  TRANSACTIONS: `${API_ROOT}/transaction`,
  TRANSACTION_BY_ID: (id) => `${API_ROOT}/transaction/${id}`,
  TRANSACTION_EXPORT: `${API_ROOT}/transaction/export`,
});

export default API_ENDPOINTS;
