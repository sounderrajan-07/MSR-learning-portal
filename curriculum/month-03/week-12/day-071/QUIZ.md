# Quiz — Day 71: Connecting React Frontend to Express Backend (Axios)

**Q1.** Why set baseURL: "/api/v1" instead of "http://localhost:5000/api/v1"?
   A) Works seamlessly in both Vite dev proxy and Vercel production
   B) Faster JSON
   C) Required by React
   D) Disables HTTPS

**Q2.** What does withCredentials: true enable in Axios?
   A) Sending/receiving httpOnly cookies across requests
   B) Encrypting body
   C) Auto-retrying 500s
   D) Caching HTML

**Q3.** Where should the Authorization Bearer header be attached once for all calls?
   A) In index.html
   B) In an Axios request interceptor
   C) In CSS
   D) In package.json

**Q4.** What does Vite server.proxy solve during local development?
   A) Forwards /api requests to localhost:5000 cleanly
   B) Builds Docker images
   C) Runs Prisma
   D) Generates PDFs

**Q5.** Where does Axios put the parsed JSON body from a response?
   A) response.body
   B) response.data
   C) response.json()
   D) response.payload

---
## Answer Key
- **Q1:** A (Works seamlessly in both Vite dev proxy and Vercel production)
- **Q2:** A (Sending/receiving httpOnly cookies across requests)
- **Q3:** B (In an Axios request interceptor)
- **Q4:** A (Forwards /api requests to localhost:5000 cleanly)
- **Q5:** B (response.data)
