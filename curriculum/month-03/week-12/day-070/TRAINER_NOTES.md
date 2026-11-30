# Trainer Notes — Day 70: API Documentation with Swagger / OpenAPI

**Schedule:** Month 3 • Week 12 • Day 70 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Document REST APIs using OpenAPI 3.0 YAML/JSON specs and serve interactive Swagger UI (/api-docs) so frontend devs and QA can test endpoints directly.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- OpenAPI 3.0 provides a language-agnostic contract between backend and frontend teams.
- Document request schemas, query params, response examples, and securitySchemes (BearerAuth).
- Serve interactive docs with swagger-ui-express at /api-docs.
- Keep OpenAPI specs in sync with Zod validation schemas.

## Live Demo Code
### Program 1: Minimal OpenAPI 3.0 Spec Object
```javascript
export const openApiSpec = {
  openapi: '3.0.0',
  info: { title: 'MSR Portal API', version: '1.0.0' },
  paths: {
    '/api/v1/health': { get: { summary: 'Health check', responses: { 200: { description: 'OK' } } } },
  },
};
console.log(openApiSpec.openapi, Object.keys(openApiSpec.paths));
```
- **Expected Output:** `3.0.0 ['/api/v1/health']`
- **Explanation:** Valid OpenAPI 3.0 specification object.

### Program 2: Bearer JWT Security Scheme
```javascript
const securitySchemes = { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } };
```
- **Expected Output:** `Enables the "Authorize" padlock button in Swagger UI.`
- **Explanation:** Lets developers test protected endpoints in Swagger UI.
