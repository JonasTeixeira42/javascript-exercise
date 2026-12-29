const request = (url, options = {}) =>
  fetch(url, options)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => ({ error: true, message: error.message }));

const createRequest = (method) => (url, data) =>
  request(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

export const get = (url) => request(url);
