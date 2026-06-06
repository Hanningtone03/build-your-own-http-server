const net = require("net");
const { parseRequest } = require("./requestParser");
const { route } = require("./router");
const { buildResponse } = require("./responseBuilder");

const PORT = 4221;

const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    const rawRequest = data.toString();
    const request = parseRequest(rawRequest);
    const handler = route(request);
    const response = buildResponse(handler(request));
    socket.write(response);
    socket.end();
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err.message);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});