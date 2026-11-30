# Quiz — Day 78: Mini Project Lab: Blog API with Users, Posts & Comments

**Q1.** Why store blog comments in a separate Comment collection rather than inside Post?
   A) Prevents Post document from hitting 16MB limit and enables comment pagination
   B) MongoDB forbids arrays
   C) Faster CSS
   D) No schemas needed

**Q2.** Which field on Post should have a unique index for SEO URLs?
   A) body
   B) slug
   C) likes
   D) createdAt

**Q3.** What should .populate("author", "name") exclude?
   A) name
   B) passwordHash and refreshTokenHash
   C) _id
   D) All strings

**Q4.** Which index speeds up loading all comments for a post?
   A) { post: 1, createdAt: -1 }
   B) { text: 1 }
   C) { _id: -1 }
   D) None

**Q5.** What status should POST /posts/:id/comments return?
   A) 200
   B) 201 Created
   C) 404
   D) 304

---
## Answer Key
- **Q1:** A (Prevents Post document from hitting 16MB limit and enables comment pagination)
- **Q2:** B (slug)
- **Q3:** B (passwordHash and refreshTokenHash)
- **Q4:** A ({ post: 1, createdAt: -1 })
- **Q5:** B (201 Created)
