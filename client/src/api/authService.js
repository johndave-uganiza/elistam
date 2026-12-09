import fetchApi from "./apiClient";
import API_ENDPOINTS from "./apiEndpoints";

async function login(credentials) {
  const response = await fetchApi(API_ENDPOINTS.AUTH_LOGIN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: credentials.email || "",
      password: credentials.password || "",
    }),
  });

  return await response.json();
}

async function getSession() {
  const response = await fetchApi(API_ENDPOINTS.AUTH_SESSION, {
    method: "GET",
  });

  if (response.status === 401) {
    return false;
  }

  if (!response.ok) {
    throw new Error(`Session request failed (${response.status})`);
  }

  const result = await response.json();
  return result.isAuthenticated === true;
}

async function logout() {
  const response = await fetchApi(API_ENDPOINTS.AUTH_LOGOUT, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(`Logout request failed (${response.status})`);
  }
}

export { getSession, login, logout };
