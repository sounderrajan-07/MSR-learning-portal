# Trainer Notes — Day 142: Node, Express, MongoDB & System Design Interview Prep

**Schedule:** Month 6 • Week 24 • Day 142 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Prepare for backend & system design interviews: Node Event Loop, Middleware execution, JWT vs Sessions, SQL vs NoSQL, Indexing, Caching, Rate Limiting, and scaling a URL shortener / LMS.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Articulate JWT stateless auth vs stateful sessions and why Refresh Token rotation matters.
- Explain how DB indexes and Redis Cache-Aside scale read-heavy workloads.
- Structure System Design answers: Requirements -> Capacity -> API/Schema -> Bottlenecks & Caching.
- Contrast SQL (ACID, joins) vs NoSQL (flexible docs, horizontal sharding).

## Live Demo Code
### Program 1: System Design 4-Step Framework
```javascript
const designSteps = ['1. Clarify Requirements', '2. Core API & DB Schema', '3. High-Level Architecture', '4. Scale (Indexes, Redis, CDN, Rate Limit)'];
console.log(designSteps.join(' -> '));
```
- **Expected Output:** `1. Clarify Requirements -> 2. Core API & DB Schema -> 3. High-Level Architecture -> 4. Scale`
- **Explanation:** Keeps 30-minute system design interviews structured.

### Program 2: Stateless API Scaling Principle
```javascript
console.log('Keep auth & cache external (JWT + Redis + DB) so any API instance can handle any request.');
```
- **Expected Output:** `Keep auth & cache external (JWT + Redis + DB) so any API instance can handle any request.`
- **Explanation:** Core rule for horizontal scaling behind a load balancer.
