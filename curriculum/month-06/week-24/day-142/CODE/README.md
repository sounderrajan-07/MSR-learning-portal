# Day 142 Code Demos — Node, Express, MongoDB & System Design Interview Prep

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
