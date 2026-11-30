# Teaching Script — Day 97: Redis Fundamentals: In-Memory Caching & TTL Patterns

## Opening Hook (5 min)
"Today on Day 97, we master **Redis Fundamentals: In-Memory Caching & TTL Patterns** — Accelerate read-heavy APIs using Redis in-memory key-value caching, Cache-Aside pattern (get -> miss -> DB -> set with EX TTL), and JSON serialization."

## Concept Walkthrough
- Redis stores data in RAM for sub-millisecond read/write latency.
- Always set an expiration TTL (EX seconds) on cached keys to avoid stale memory bloat.
- Cache-Aside reads Redis first, falls back to DB on cache miss, and populates Redis.
- Serialize objects with JSON.stringify() and parse with JSON.parse().

## Live Coding Walkthrough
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
