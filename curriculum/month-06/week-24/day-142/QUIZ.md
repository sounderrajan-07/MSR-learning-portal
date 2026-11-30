# Quiz — Day 142: Node, Express, MongoDB & System Design Interview Prep

**Q1.** Why must horizontally scaled Express servers avoid storing session state in local RAM?
   A) Subsequent requests routed to another instance won’t see that RAM state
   B) RAM is read-only
   C) Node forbids objects
   D) Breaks JSON

**Q2.** What is the first step in a System Design interview?
   A) Pick CSS framework
   B) Clarify functional & non-functional requirements
   C) Write HTML
   D) Buy domain

**Q3.** How do you speed up a slow read endpoint with 100k DB rows?
   A) Add appropriate DB index + pagination + Redis caching
   B) Remove auth
   C) Use console.log
   D) Increase font size

**Q4.** What is the difference between 401 and 403 HTTP status codes?
   A) 401 = unauthenticated; 403 = authenticated but forbidden
   B) Same thing
   C) 403 = not found
   D) 401 = server crash

**Q5.** When is PostgreSQL/SQL preferred over MongoDB?
   A) Complex multi-table relational transactions (payments, ledgers, enrollments)
   B) Unstructured logs only
   C) Static images
   D) CSS

---
## Answer Key
- **Q1:** A (Subsequent requests routed to another instance won’t see that RAM state)
- **Q2:** B (Clarify functional & non-functional requirements)
- **Q3:** A (Add appropriate DB index + pagination + Redis caching)
- **Q4:** A (401 = unauthenticated; 403 = authenticated but forbidden)
- **Q5:** A (Complex multi-table relational transactions (payments, ledgers, enrollments))
