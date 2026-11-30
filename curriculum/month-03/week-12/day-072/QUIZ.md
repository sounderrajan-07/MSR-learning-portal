# Quiz — Day 72: Month 3 Major Lab: Full CRUD REST API + Swagger Docs

**Q1.** In what order should routes and errorHandler be mounted in app.js?
   A) errorHandler first, routes last
   B) Routes first, notFoundHandler and errorHandler last
   C) Doesn’t matter
   D) CORS last

**Q2.** What is the benefit of separating Services from Controllers?
   A) Test business logic cleanly without HTTP req/res
   B) Faster CSS
   C) Smaller HTML
   D) No package.json needed

**Q3.** Which route serves interactive OpenAPI documentation?
   A) /api-docs
   B) /favicon.ico
   C) /robots.txt
   D) /dist

**Q4.** What HTTP status should a valid DELETE endpoint return?
   A) 404
   B) 200 or 204
   C) 500
   D) 301

**Q5.** How does React connect cleanly to the Express API in dev & prod?
   A) Axios baseURL "/api/v1" + Vite proxy / Vercel rewrite
   B) Hardcoded IP address
   C) Inline SQL
   D) FTP

---
## Answer Key
- **Q1:** B (Routes first, notFoundHandler and errorHandler last)
- **Q2:** A (Test business logic cleanly without HTTP req/res)
- **Q3:** A (/api-docs)
- **Q4:** B (200 or 204)
- **Q5:** A (Axios baseURL "/api/v1" + Vite proxy / Vercel rewrite)
