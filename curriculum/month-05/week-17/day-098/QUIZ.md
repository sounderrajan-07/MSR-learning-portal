# Quiz — Day 98: Redis Rate Limiting & Cache Invalidation Strategies

**Q1.** Why use Redis instead of local JS memory for rate limiting in production?
   A) Works across multiple serverless/container instances
   B) Free CSS
   C) No TTL needed
   D) Replaces JWT

**Q2.** Which Redis command atomically increments a counter by 1?
   A) ADD
   B) INCR
   C) PLUS
   D) COUNT

**Q3.** What should happen to cached catalog data when an Admin edits a course?
   A) Wait 30 days
   B) Invalidate (DEL) the stale cache key immediately
   C) Delete DB
   D) Restart Node

**Q4.** What HTTP status code does rate limiting return?
   A) 401
   B) 403
   C) 429 Too Many Requests
   D) 500

**Q5.** How should an app behave if the Redis cache server goes down briefly?
   A) Crash entire site
   B) Log warning and fall back to DB gracefully
   C) Delete users
   D) Return 404

---
## Answer Key
- **Q1:** A (Works across multiple serverless/container instances)
- **Q2:** B (INCR)
- **Q3:** B (Invalidate (DEL) the stale cache key immediately)
- **Q4:** C (429 Too Many Requests)
- **Q5:** B (Log warning and fall back to DB gracefully)
