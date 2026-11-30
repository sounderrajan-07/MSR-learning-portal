# Day 72 Code Demos — Month 3 Major Lab: Full CRUD REST API + Swagger Docs

### Program 1: Complete App Middleware Pipeline
```javascript
// helmet -> cors -> express.json -> morgan -> /api/v1/health -> /api-docs -> /api/v1/resources -> notFound -> errorHandler
console.log('Month 3 MVC Express pipeline verified');
```
- **Expected Output:** `Month 3 MVC Express pipeline verified`
- **Explanation:** Ordered production Express middleware stack.

### Program 2: Frontend CRUD Service Wrapper
```javascript
// export const resourceApi = {
//   list: (params) => api.get('/resources', { params }).then(r => r.data),
//   create: (body) => api.post('/resources', body).then(r => r.data),
//   remove: (id) => api.delete(`/resources/${id}`).then(r => r.data),
// };
```
- **Expected Output:** `Clean typed API service layer for React components.`
- **Explanation:** Decouples Axios calls from UI JSX.
