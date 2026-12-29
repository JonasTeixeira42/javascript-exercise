const request = (url, options = {}) =>
  fetch(url, options)
    .then((response) => response.json())
    .catch((error) => ({ error: true, message: error.message }));

const createRequest = (method) => (url, data) =>
  request(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

const get = (url) => request(url);

const post = createRequest("POST");
