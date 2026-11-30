# Day 98: Redis Rate Limiting & Cache Invalidation Strategies

**Schedule:** Month 5 • Week 17 • Day 98 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build distributed sliding/fixed-window rate limiters in Redis (INCR + EXPIRE) across multiple server instances and invalidate stale caches cleanly on writes.

## 2. Key Takeaways
- In-memory rate limiters fail across horizontal server instances; Redis centralizes counters.
- Use atomic INCR + EXPIRE in Redis for fixed-window rate limiting.
- Invalidate (del) affected cache keys whenever POST/PATCH/DELETE mutates DB data.
- Degrade gracefully if Redis is temporarily unreachable rather than crashing the API.

## 3. Hands-On Practice Programs
### Program 1: Redis Fixed-Window Rate Limiter Logic
```javascript
async function checkRateLimit(redis, ip, limit = 60, windowSec = 60) {
  const key = `rl:${ip}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, windowSec);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}
console.log(typeof checkRateLimit);
```
- **Expected Output:** `function`
- **Explanation:** Atomic Redis counter with first-hit window expiration.

### Program 2: Write-Through Cache Invalidation
```javascript
// After Admin updates a course:
// await Promise.all([redis.del('msr:catalog'), redis.del(`msr:course:${id}`)]);
console.log('Invalidate related keys on DB mutation');
```
- **Expected Output:** `Invalidate related keys on DB mutation`
- **Explanation:** Keeps cached reads consistent after writes.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Redis Rate Limiting & Cache Invalidation
- **Distributed Rate Limit:** Memory-based rate limiter பல servers-இல் வேலை செய்யாது; Redis `INCR` + `EXPIRE` அனைத்து instances-க்கும் பொதுவான counter தரும்!
- **Cache Invalidation:** Admin ஒரு course-ஐ update செய்யும்போது `await redis.del('msr:courses:catalog')` செய்து பழைய cache-ஐ நீக்க வேண்டும்.
