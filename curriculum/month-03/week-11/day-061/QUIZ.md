# Quiz — Day 61: Express.js Setup, Routing & Request Lifecycle

**Q1.** Which middleware parses incoming JSON request bodies into req.body?
   A) express.static()
   B) express.json()
   C) express.Router()
   D) cors()

**Q2.** Why separate app.js from server.js (app.listen)?
   A) Allows Supertest and serverless platforms like Vercel to import app without binding a port
   B) Required by HTML
   C) Makes CSS faster
   D) Avoids npm

**Q3.** In what order does Express evaluate middleware and routes?
   A) Alphabetical
   B) Top-to-bottom registration order
   C) Bottom-to-top
   D) Random

**Q4.** Which class creates a mini mountable route handler?
   A) express.Router()
   B) express.Server()
   C) express.Group()
   D) express.Path()

**Q5.** Which method sends a JSON response with status 201?
   A) res.status(201).json(data)
   B) res.send(201)
   C) res.code(201)
   D) req.json(201)

---
## Answer Key
- **Q1:** B (express.json())
- **Q2:** A (Allows Supertest and serverless platforms like Vercel to import app without binding a port)
- **Q3:** B (Top-to-bottom registration order)
- **Q4:** A (express.Router())
- **Q5:** A (res.status(201).json(data))
