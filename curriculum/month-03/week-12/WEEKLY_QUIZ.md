# Week 12 Assessment Quiz (Days 67–72)

**Q1. (Day 67)** Which layer should contain pure business logic like pricing or XP calculation?
   A) Routes
   B) Services
   C) Public HTML
   D) CORS middleware

**Q2. (Day 67)** What is the main responsibility of a Controller?
   A) Direct SQL string building
   B) Reading req data, calling services, sending res
   C) Styling React
   D) Running cron

**Q3. (Day 67)** Why keep req and res out of Service functions?
   A) Makes services reusable across HTTP, cron jobs, and unit tests
   B) Express forbids it
   C) Faster JSON
   D) Avoids npm

**Q4. (Day 68)** Why is server-side validation mandatory even if React validates forms?
   A) Attackers can call the API directly with curl/Postman
   B) React validation is slow
   C) Browsers require it
   D) Zod only runs in Node

**Q5. (Day 68)** What HTTP status code should validation failures return?
   A) 200
   B) 400 Bad Request
   C) 401
   D) 500

**Q6. (Day 68)** Why assign req.body = parsed.data after Zod parses?
   A) Strips unknown fields and applies defaults/coercions
   B) Deletes body
   C) Encrypts JSON
   D) Logs user out

**Q7. (Day 69)** What happens if you set origin: "*" and credentials: true in CORS?
   A) Works everywhere
   B) Browsers reject the response for security
   C) Disables HTTPS
   D) Deletes cookies

**Q8. (Day 69)** Which HTTP method does a browser send for a CORS preflight check?
   A) GET
   B) HEAD
   C) OPTIONS
   D) TRACE

**Q9. (Day 69)** What does helmet() add to Express responses?
   A) JSON body
   B) Security HTTP headers
   C) JWT tokens
   D) Database indexes

**Q10. (Day 70)** What standard format powers Swagger UI?
   A) GraphQL
   B) OpenAPI Specification (OAS)
   C) SOAP
   D) CSV

**Q11. (Day 70)** Which OpenAPI section defines JWT Bearer authentication?
   A) paths
   B) components.securitySchemes
   C) servers
   D) tags

**Q12. (Day 70)** What does Swagger UI let developers do in the browser?
   A) Edit CSS
   B) Inspect schemas and execute live "Try it out" API requests
   C) Deploy to AWS
   D) Run SQL migrations

**Q13. (Day 71)** Why set baseURL: "/api/v1" instead of "http://localhost:5000/api/v1"?
   A) Works seamlessly in both Vite dev proxy and Vercel production
   B) Faster JSON
   C) Required by React
   D) Disables HTTPS

**Q14. (Day 71)** What does withCredentials: true enable in Axios?
   A) Sending/receiving httpOnly cookies across requests
   B) Encrypting body
   C) Auto-retrying 500s
   D) Caching HTML

**Q15. (Day 71)** Where should the Authorization Bearer header be attached once for all calls?
   A) In index.html
   B) In an Axios request interceptor
   C) In CSS
   D) In package.json

**Q16. (Day 72)** In what order should routes and errorHandler be mounted in app.js?
   A) errorHandler first, routes last
   B) Routes first, notFoundHandler and errorHandler last
   C) Doesn’t matter
   D) CORS last

**Q17. (Day 72)** What is the benefit of separating Services from Controllers?
   A) Test business logic cleanly without HTTP req/res
   B) Faster CSS
   C) Smaller HTML
   D) No package.json needed

**Q18. (Day 72)** Which route serves interactive OpenAPI documentation?
   A) /api-docs
   B) /favicon.ico
   C) /robots.txt
   D) /dist

