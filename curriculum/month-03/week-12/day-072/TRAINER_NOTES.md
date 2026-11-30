# Trainer Notes — Day 72: Month 3 Major Lab: Full CRUD REST API + Swagger Docs

**Schedule:** Month 3 • Week 12 • Day 72 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Ship P11: a production-structured MVC Express REST API with Zod validation, helmet/cors/morgan, centralized error handling, OpenAPI/Swagger UI docs, and React Axios integration.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Demonstrates full Month 3 mastery: layered Express MVC + Zod + Swagger + React Axios.
- Test every endpoint in both Swagger UI and the React frontend.
- Ensure consistent { success, message, data } API envelopes across all routes.
- Verify zero unhandled promise rejections and clean 400/404 responses.

## Live Demo Code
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
