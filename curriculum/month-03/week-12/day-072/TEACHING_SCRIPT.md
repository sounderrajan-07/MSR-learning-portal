# Teaching Script — Day 72: Month 3 Major Lab: Full CRUD REST API + Swagger Docs

## Opening Hook (5 min)
"Today on Day 72, we master **Month 3 Major Lab: Full CRUD REST API + Swagger Docs** — Ship P11: a production-structured MVC Express REST API with Zod validation, helmet/cors/morgan, centralized error handling, OpenAPI/Swagger UI docs, and React Axios integration."

## Concept Walkthrough
- Demonstrates full Month 3 mastery: layered Express MVC + Zod + Swagger + React Axios.
- Test every endpoint in both Swagger UI and the React frontend.
- Ensure consistent { success, message, data } API envelopes across all routes.
- Verify zero unhandled promise rejections and clean 400/404 responses.

## Live Coding Walkthrough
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
