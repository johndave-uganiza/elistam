function fetchApi(endpoint, options = {}) {
  return fetch(endpoint, {
    ...options,
    credentials: "include",
    headers: {
      ...options.headers,
      "X-Requested-With": "XMLHttpRequest",
    },
  });
}

export default fetchApi;
