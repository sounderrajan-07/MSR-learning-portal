# Solutions — Day 58: Node http Module, Request/Response Cycle & Status Codes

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
