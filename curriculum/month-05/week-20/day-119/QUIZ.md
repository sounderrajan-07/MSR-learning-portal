# Quiz — Day 119: Integrating AI APIs (Gemini/OpenAI) Safely in Node/Express

**Q1.** Why must GEMINI_API_KEY NEVER be stored in Vite client/.env as VITE_GEMINI_KEY?
   A) VITE_* variables are bundled into public browser JS where anyone can steal them
   B) Vite rejects strings
   C) Breaks CSS
   D) Slows React

**Q2.** How do you protect an AI endpoint from abuse and runaway billing?
   A) Auth middleware + rate limiting + prompt length cap
   B) No auth
   C) Infinite retries
   D) Client-side only

**Q3.** Why wrap AI JSON.parse() in try/catch?
   A) LLMs can occasionally return malformed JSON or markdown fences
   B) Required by CSS
   C) Faster DB
   D) Prevents CORS

**Q4.** Where should the AI SDK / fetch call execute?
   A) In Express backend controller/service
   B) In index.html
   C) In CSS
   D) In localStorage

**Q5.** What should happen if the upstream AI provider returns 429 or times out?
   A) Return a clean 503/429 friendly message instead of crashing the server
   B) Expose API key
   C) Drop database
   D) Loop forever

---
## Answer Key
- **Q1:** A (VITE_* variables are bundled into public browser JS where anyone can steal them)
- **Q2:** A (Auth middleware + rate limiting + prompt length cap)
- **Q3:** A (LLMs can occasionally return malformed JSON or markdown fences)
- **Q4:** A (In Express backend controller/service)
- **Q5:** A (Return a clean 503/429 friendly message instead of crashing the server)
