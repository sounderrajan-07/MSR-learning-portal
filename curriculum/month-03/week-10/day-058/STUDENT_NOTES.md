# Day 58: Node http Module, Request/Response Cycle & Status Codes

**Schedule:** Month 3 • Week 10 • Day 58 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build a raw HTTP server with node:http to understand req.method, req.url, JSON headers, streaming request bodies, and HTTP status codes (200, 201, 400, 401, 404, 500).

## 2. Key Takeaways
- http.createServer((req, res) => ...) handles raw incoming requests and outgoing responses.
- Always set Content-Type: application/json and an accurate HTTP status code.
- 2xx = Success, 4xx = Client Error, 5xx = Server Error.
- Every request path must call res.end() or the client hangs indefinitely.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Node `http` Module & Status Codes
- **Express-க்கு அடிப்படை:** Express பின்னணியில் Node-இன் `http.createServer((req, res) => ...)`-ஐத் தான் பயன்படுத்துகிறது!
- **முக்கிய Status Codes:**
  - `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`.
