# Day 70: API Documentation with Swagger / OpenAPI

**Schedule:** Month 3 • Week 12 • Day 70 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Document REST APIs using OpenAPI 3.0 YAML/JSON specs and serve interactive Swagger UI (/api-docs) so frontend devs and QA can test endpoints directly.

## 2. Key Takeaways
- OpenAPI 3.0 provides a language-agnostic contract between backend and frontend teams.
- Document request schemas, query params, response examples, and securitySchemes (BearerAuth).
- Serve interactive docs with swagger-ui-express at /api-docs.
- Keep OpenAPI specs in sync with Zod validation schemas.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Swagger / OpenAPI Documentation
- **OpenAPI 3.0:** உங்கள் API endpoints, request body, status codes, மற்றும் Bearer JWT auth அனைத்தையும் தரப்படுத்தப்பட்ட JSON/YAML format-இல் ஆவணப்படுத்தும்.
- **Swagger UI:** `/api-docs` route-இல் interactive documentation காட்டி "Try it out" மூலம் test செய்ய உதவும்.
