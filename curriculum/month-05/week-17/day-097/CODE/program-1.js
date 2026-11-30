async function getOrSetCache(cache, key, ttlSec, fetcher) {
  const hit = await cache.get(key);
  if (hit) return JSON.parse(hit);
  const fresh = await fetcher();
  await cache.set(key, JSON.stringify(fresh), { EX: ttlSec });
  return fresh;
}
console.log(typeof getOrSetCache);
