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

export { login };
