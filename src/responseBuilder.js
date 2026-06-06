const STATUS_MESSAGES = {
  200: "OK",
  404: "Not Found",
  500: "Internal Server Error",
};

function buildResponse({ status, body }) {
  const statusMessage = STATUS_MESSAGES[status] || "Unknown";
  const contentLength = Buffer.byteLength(body);

  const response = [
    `HTTP/1.1 ${status} ${statusMessage}`,
    `Content-Type: text/plain`,
    `Content-Length: ${contentLength}`,
    ``,
    body,
  ].join("\r\n");

  return response;
}

module.exports = { buildResponse };