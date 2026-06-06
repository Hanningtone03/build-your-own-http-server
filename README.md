# Build Your Own HTTP Server

A raw HTTP/1.1 server built from scratch in Node.js using only TCP sockets — no Express, no frameworks, no `http` module.

## How it works

Most developers use frameworks like Express without understanding what happens underneath. This project implements the core of what those frameworks do:

- Opens a raw TCP socket and listens for connections
- Parses incoming HTTP requests manually (method, path, headers, body)
- Routes requests to the correct handler based on method and path
- Builds a valid HTTP response string and sends it back

## Project structure
