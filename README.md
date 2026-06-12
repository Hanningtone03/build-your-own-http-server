![CI](https://github.com/Hanningtone03/build-your-own-http-server/actions/workflows/ci.yml/badge.svg)

# Build Your Own HTTP Server

A raw HTTP/1.1 server in Node.js using TCP sockets; no Express, no frameworks, no `http` module.

## How it works

Opening a TCP socket, reading raw bytes, parsing HTTP manually, routing by path, building a response string and writing it back. No abstractions.

## Project structure

```
src/
├── server.js
├── requestParser.js
├── router.js
└── responseBuilder.js
```

## Running locally

```bash
node src/server.js
```

Open `http://localhost:4221` in browser.

## Routes

| Method | Path | Response |
|--------|------|----------|
| GET | `/` | 200 |
| GET | `/about` | 200 |
| ANY | `*` | 404 |

## Tech

- Node.js
- `net` module
- No external dependencies
