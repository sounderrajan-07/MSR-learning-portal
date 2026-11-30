# Week 14 Answer Key (Days 79–84)

- **Q1:** A — Too fast for brute-force cracking and lack built-in work factor
- **Q2:** B — Rainbow table attacks and identical hashes for same passwords
- **Q3:** B — bcrypt.compare()
- **Q4:** B — No, only Base64URL encoded and signed
- **Q5:** B — Header, Payload, Signature
- **Q6:** A — Limits damage window if an access token is leaked
- **Q7:** B — Client-side JavaScript (document.cookie) from reading the token
- **Q8:** C — 401 Unauthorized
- **Q9:** A — Detects suspended/deleted users or invalidated sessions immediately
- **Q10:** B — 403 Forbidden
- **Q11:** A — Accessing another user’s record just by changing the :id in the URL
- **Q12:** A — Prevents privilege escalation where a user signs up as admin
- **Q13:** B — Brute-force password guessing & credential stuffing
- **Q14:** A — Rejects objects like { $gt: "" } where a string is expected
- **Q15:** A — Prevents huge payload denial-of-service (DoS) memory spikes
- **Q16:** A — Clear refreshTokenHash in DB and clear cookies
- **Q17:** A — Even if DB is leaked, attackers cannot use raw reset tokens
- **Q18:** C — 423 Locked (or 429)
