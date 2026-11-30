# Trainer Notes — Day 98: Redis Rate Limiting & Cache Invalidation Strategies

**Schedule:** Month 5 • Week 17 • Day 98 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build distributed sliding/fixed-window rate limiters in Redis (INCR + EXPIRE) across multiple server instances and invalidate stale caches cleanly on writes.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- In-memory rate limiters fail across horizontal server instances; Redis centralizes counters.
- Use atomic INCR + EXPIRE in Redis for fixed-window rate limiting.
- Invalidate (del) affected cache keys whenever POST/PATCH/DELETE mutates DB data.
- Degrade gracefully if Redis is temporarily unreachable rather than crashing the API.

## Live Demo Code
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
