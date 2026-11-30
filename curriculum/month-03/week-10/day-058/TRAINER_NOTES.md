# Trainer Notes — Day 58: Node http Module, Request/Response Cycle & Status Codes

**Schedule:** Month 3 • Week 10 • Day 58 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build a raw HTTP server with node:http to understand req.method, req.url, JSON headers, streaming request bodies, and HTTP status codes (200, 201, 400, 401, 404, 500).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- http.createServer((req, res) => ...) handles raw incoming requests and outgoing responses.
- Always set Content-Type: application/json and an accurate HTTP status code.
- 2xx = Success, 4xx = Client Error, 5xx = Server Error.
- Every request path must call res.end() or the client hangs indefinitely.

## Live Demo Code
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
