# Day 97: Redis Fundamentals: In-Memory Caching & TTL Patterns

**Schedule:** Month 5 • Week 17 • Day 97 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Accelerate read-heavy APIs using Redis in-memory key-value caching, Cache-Aside pattern (get -> miss -> DB -> set with EX TTL), and JSON serialization.

## 2. Key Takeaways
- Redis stores data in RAM for sub-millisecond read/write latency.
- Always set an expiration TTL (EX seconds) on cached keys to avoid stale memory bloat.
- Cache-Aside reads Redis first, falls back to DB on cache miss, and populates Redis.
- Serialize objects with JSON.stringify() and parse with JSON.parse().

## 3. Hands-On Practice Programs
### Program 1: Cache-Aside Helper Function
```javascript
async function getOrSetCache(cache, key, ttlSec, fetcher) {
  const hit = await cache.get(key);
  if (hit) return JSON.parse(hit);
  const fresh = await fetcher();
  await cache.set(key, JSON.stringify(fresh), { EX: ttlSec });
  return fresh;
}
console.log(typeof getOrSetCache);
```
- **Expected Output:** `function`
- **Explanation:** Reusable Cache-Aside wrapper with automatic TTL expiration.

### Program 2: Namespaced Cache Keys
```javascript
const courseKey = (slug) => `msr:course:${slug}:v1`;
console.log(courseKey('mern-stack'));
```
- **Expected Output:** `msr:course:mern-stack:v1`
- **Explanation:** Versioned key naming prevents collisions and eases cache busting.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Redis Caching & TTL Patterns
- **Redis என்றால் என்ன?** Disk-ஐ விடப் பல மடங்கு வேகமான **In-Memory Key-Value Store**.
- **Cache-Aside Pattern:** 1) Redis-இல் `get(key)` பார் -> 2) இருந்தால் (Cache Hit) உடனே கொடு -> 3) இல்லையென்றால் (Cache Miss) DB-இலிருந்து எடுத்து `set(key, val, 'EX', 60)` என **TTL (Time-To-Live)** உடன் சேமி!
