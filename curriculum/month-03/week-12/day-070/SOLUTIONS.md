# Solutions — Day 70: API Documentation with Swagger / OpenAPI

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
