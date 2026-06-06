function parseRequest(raw) {
  const lines = raw.split("\r\n");
  const [method, path, httpVersion] = lines[0].split(" ");

  const headers = {};
  let i = 1;

  while (i < lines.length && lines[i] !== "") {
    const [key, ...valueParts] = lines[i].split(": ");
    headers[key.toLowerCase()] = valueParts.join(": ");
    i++;
  }

  const body = lines.slice(i + 1).join("\r\n");

  return { method, path, httpVersion, headers, body };
}

module.exports = { parseRequest };