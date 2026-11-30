# Week 17 Assessment Quiz (Days 97–102)

**Q1. (Day 97)** Where does Redis primarily store active data?
   A) Hard disk only
   B) In-memory (RAM)
   C) Browser localStorage
   D) CSS

**Q2. (Day 97)** What does TTL stand for in caching?
   A) Total Table Length
   B) Time-To-Live
   C) Token Transfer Layer
   D) Type To Load

**Q3. (Day 97)** What happens on a Cache Miss in Cache-Aside?
   A) Return 404
   B) Fetch from DB, cache with TTL, and return data
   C) Restart server
   D) Delete key

**Q4. (Day 98)** Why use Redis instead of local JS memory for rate limiting in production?
   A) Works across multiple serverless/container instances
   B) Free CSS
   C) No TTL needed
   D) Replaces JWT

**Q5. (Day 98)** Which Redis command atomically increments a counter by 1?
   A) ADD
   B) INCR
   C) PLUS
   D) COUNT

**Q6. (Day 98)** What should happen to cached catalog data when an Admin edits a course?
   A) Wait 30 days
   B) Invalidate (DEL) the stale cache key immediately
   C) Delete DB
   D) Restart Node

**Q7. (Day 99)** How do you send a Socket.io event only to users in room "batch-1"?
   A) io.emit()
   B) io.to("batch-1").emit()
   C) socket.broadcastAll()
   D) res.send()

**Q8. (Day 99)** Why call socket.off() in React useEffect cleanup?
   A) Prevents duplicate handlers and memory leaks on remount
   B) Closes MongoDB
   C) Clears cookies
   D) Stops Vite

**Q9. (Day 99)** Where should JWT verification happen for Socket.io connections?
   A) In CSS
   B) In io.use() handshake middleware
   C) In localStorage
   D) Never

**Q10. (Day 100)** What does Supertest allow you to test?
   A) CSS grid
   B) Express HTTP endpoints directly against the app object
   C) MongoDB Compass UI
   D) Docker builds

**Q11. (Day 100)** What are the 3 phases of a clean unit test?
   A) Start, Run, Stop
   B) Arrange, Act, Assert
   C) Build, Push, Deploy
   D) GET, POST, PUT

**Q12. (Day 100)** Why test 401 and 403 error cases alongside 200 OK?
   A) Verifies auth and RBAC security rules actually block unauthorized access
   B) Required by HTML
   C) Makes CSS smaller
   D) Avoids npm

**Q13. (Day 101)** Which RTL query is most accessible and recommended first?
   A) getByTestId
   B) getByRole
   C) container.querySelector
   D) getByClass

**Q14. (Day 101)** Which RTL query variant waits asynchronously for an element to appear?
   A) getByText
   B) queryByText
   C) findByText
   D) allByText

**Q15. (Day 101)** Which query returns null instead of throwing when asserting an element is NOT present?
   A) getByText
   B) queryByText
   C) findByText
   D) expectByText

**Q16. (Day 102)** How can integration tests easily verify whether a route served from cache or DB?
   A) Check X-Cache: HIT / MISS response header or spy on DB call
   B) Check CSS
   C) Check font size
   D) Reload browser

**Q17. (Day 102)** Why reset test data in beforeEach / afterEach?
   A) Prevents tests from interfering with each other
   B) Makes DB bigger
   C) Disables JWT
   D) Required by CORS

**Q18. (Day 102)** What happens if Redis is mocked or unavailable in CI?
   A) Tests/API should still handle or mock cache cleanly
   B) Delete repo
   C) Skip auth
   D) Hardcode passwords

