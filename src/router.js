function route(request) {
  const { method, path } = request;

  if (method === "GET" && path === "/") {
    return () => ({ status: 200, body: "Welcome to my HTTP server!" });
  }

  if (method === "GET" && path === "/about") {
    return () => ({ status: 200, body: "This is a raw HTTP server built from scratch." });
  }

  return () => ({ status: 404, body: "404 Not Found" });
}

module.exports = { route };