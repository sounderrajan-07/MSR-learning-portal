# Day 97 Code Demos — Redis Fundamentals: In-Memory Caching & TTL Patterns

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
