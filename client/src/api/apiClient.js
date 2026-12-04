function fetchApi(endpoint, { token, ...options } = {}) {
  const requestOptions = { ...options };

  if (token !== undefined) {
    requestOptions.headers = {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  return fetch(endpoint, requestOptions);
}

export default fetchApi;
