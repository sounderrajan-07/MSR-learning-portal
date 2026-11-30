# Quiz — Day 102: Lab: Adding Redis + Automated Tests to an Express API

**Q1.** How can integration tests easily verify whether a route served from cache or DB?
   A) Check X-Cache: HIT / MISS response header or spy on DB call
   B) Check CSS
   C) Check font size
   D) Reload browser

**Q2.** Why reset test data in beforeEach / afterEach?
   A) Prevents tests from interfering with each other
   B) Makes DB bigger
   C) Disables JWT
   D) Required by CORS

**Q3.** What happens if Redis is mocked or unavailable in CI?
   A) Tests/API should still handle or mock cache cleanly
   B) Delete repo
   C) Skip auth
   D) Hardcode passwords

**Q4.** Which command runs Node’s built-in test runner?
   A) node --test
   B) node --serve
   C) npm build
   D) npx vite

**Q5.** When should cache invalidation happen?
   A) On every GET
   B) After successful POST/PATCH/DELETE DB writes
   C) Never
   D) On 404

---
## Answer Key
- **Q1:** A (Check X-Cache: HIT / MISS response header or spy on DB call)
- **Q2:** A (Prevents tests from interfering with each other)
- **Q3:** A (Tests/API should still handle or mock cache cleanly)
- **Q4:** A (node --test)
- **Q5:** B (After successful POST/PATCH/DELETE DB writes)
