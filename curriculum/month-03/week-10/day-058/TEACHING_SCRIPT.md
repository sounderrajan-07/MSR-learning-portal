# Teaching Script — Day 58: Node http Module, Request/Response Cycle & Status Codes

## Opening Hook (5 min)
"Today on Day 58, we master **Node http Module, Request/Response Cycle & Status Codes** — Build a raw HTTP server with node:http to understand req.method, req.url, JSON headers, streaming request bodies, and HTTP status codes (200, 201, 400, 401, 404, 500)."

## Concept Walkthrough
- http.createServer((req, res) => ...) handles raw incoming requests and outgoing responses.
- Always set Content-Type: application/json and an accurate HTTP status code.
- 2xx = Success, 4xx = Client Error, 5xx = Server Error.
- Every request path must call res.end() or the client hangs indefinitely.

## Live Coding Walkthrough
### Program 1: Raw Node HTTP JSON Server
```javascript
import http from 'node:http';
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') {
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true }));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not Found' }));
});
console.log(typeof server.listen);
```
- **Expected Output:** `function`
- **Explanation:** Demonstrates manual routing and status codes without Express.

### Program 2: Status Code Lookup Map
```javascript
const STATUS = { OK: 200, CREATED: 201, BAD_REQUEST: 400, UNAUTHORIZED: 401, NOT_FOUND: 404 };
console.log(STATUS.CREATED, STATUS.UNAUTHORIZED);
```
- **Expected Output:** `201 401`
- **Explanation:** Keeps HTTP response codes semantic and consistent.
