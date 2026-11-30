# Quiz — Day 97: Redis Fundamentals: In-Memory Caching & TTL Patterns

**Q1.** Where does Redis primarily store active data?
   A) Hard disk only
   B) In-memory (RAM)
   C) Browser localStorage
   D) CSS

**Q2.** What does TTL stand for in caching?
   A) Total Table Length
   B) Time-To-Live
   C) Token Transfer Layer
   D) Type To Load

**Q3.** What happens on a Cache Miss in Cache-Aside?
   A) Return 404
   B) Fetch from DB, cache with TTL, and return data
   C) Restart server
   D) Delete key

**Q4.** Why always attach an EX TTL to cached API responses?
   A) Prevents unbounded RAM growth and stale data
   B) Required by JSON
   C) Encrypts data
   D) Faster CSS

**Q5.** Which format stores JS objects in Redis strings?
   A) JSON.stringify
   B) BSON only
   C) CSV
   D) XML

---
## Answer Key
- **Q1:** B (In-memory (RAM))
- **Q2:** B (Time-To-Live)
- **Q3:** B (Fetch from DB, cache with TTL, and return data)
- **Q4:** A (Prevents unbounded RAM growth and stale data)
- **Q5:** A (JSON.stringify)
