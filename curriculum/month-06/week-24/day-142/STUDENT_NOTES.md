# Day 142: Node, Express, MongoDB & System Design Interview Prep

**Schedule:** Month 6 • Week 24 • Day 142 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Prepare for backend & system design interviews: Node Event Loop, Middleware execution, JWT vs Sessions, SQL vs NoSQL, Indexing, Caching, Rate Limiting, and scaling a URL shortener / LMS.

## 2. Key Takeaways
- Articulate JWT stateless auth vs stateful sessions and why Refresh Token rotation matters.
- Explain how DB indexes and Redis Cache-Aside scale read-heavy workloads.
- Structure System Design answers: Requirements -> Capacity -> API/Schema -> Bottlenecks & Caching.
- Contrast SQL (ACID, joins) vs NoSQL (flexible docs, horizontal sharding).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Backend & System Design Interview Prep
- **Topics:** Express Middleware flow, Access+Refresh JWT rotation, 401 vs 403, SQL vs NoSQL trade-offs, Compound Indexes, Redis Cache-Aside, Horizontal Scaling (Stateless API + Load Balancer + Managed DB).
