# Week 13 Assessment Quiz (Days 73–78)

**Q1. (Day 73)** In MongoDB, what is the equivalent of a SQL table?
   A) Document
   B) Collection
   C) Field
   D) Index

**Q2. (Day 73)** What binary JSON-like format does MongoDB store internally?
   A) CSV
   B) BSON
   C) XML
   D) YAML

**Q3. (Day 73)** Which database type enforces strict table schemas and foreign keys by default?
   A) Relational SQL (e.g. PostgreSQL)
   B) Document NoSQL
   C) Key-Value
   D) In-memory cache

**Q4. (Day 74)** What does { timestamps: true } add to a Mongoose schema?
   A) expiresAt
   B) createdAt and updatedAt
   C) deletedAt
   D) version

**Q5. (Day 74)** Which schema option restricts a string field to a fixed list of values?
   A) match
   B) enum
   C) allow
   D) set

**Q6. (Day 74)** Which option removes leading/trailing whitespace on String fields?
   A) clean: true
   B) trim: true
   C) strip: true
   D) lowercase: true

**Q7. (Day 75)** What does { new: true } do in findByIdAndUpdate?
   A) Creates a new collection
   B) Returns the modified document rather than the original
   C) Skips validation
   D) Deletes old doc

**Q8. (Day 75)** Why pass runValidators: true on updates?
   A) Mongoose skips schema validators on update by default
   B) Faster writes
   C) Enables CORS
   D) Adds timestamps

**Q9. (Day 75)** What does .lean() do on a read query?
   A) Returns plain JS objects without Mongoose hydration overhead
   B) Compresses DB
   C) Deletes nulls
   D) Encrypts fields

**Q10. (Day 76)** When should you prefer Referencing over Embedding?
   A) When child items can grow unbounded (thousands of comments)
   B) For 2 address fields
   C) When data is never queried
   D) For booleans

**Q11. (Day 76)** Why pass a second argument to .populate("author", "name")?
   A) Selects only safe public fields like name
   B) Sorts results
   C) Limits to 1 doc
   D) Enables write

**Q12. (Day 76)** What is the maximum BSON document size in MongoDB?
   A) 1MB
   B) 16MB
   C) 100MB
   D) 1GB

**Q13. (Day 77)** What does COLLSCAN mean in MongoDB explain() output?
   A) Fast index scan
   B) Slow full collection scan
   C) Collection deleted
   D) Connection closed

**Q14. (Day 77)** Which aggregation stage should usually come first to shrink data early?
   A) $sort
   B) $match
   C) $group
   D) $unwind

**Q15. (Day 77)** Which aggregation stage groups documents and computes $sum / $avg?
   A) $project
   B) $group
   C) $limit
   D) $lookup

**Q16. (Day 78)** Why store blog comments in a separate Comment collection rather than inside Post?
   A) Prevents Post document from hitting 16MB limit and enables comment pagination
   B) MongoDB forbids arrays
   C) Faster CSS
   D) No schemas needed

**Q17. (Day 78)** Which field on Post should have a unique index for SEO URLs?
   A) body
   B) slug
   C) likes
   D) createdAt

**Q18. (Day 78)** What should .populate("author", "name") exclude?
   A) name
   B) passwordHash and refreshTokenHash
   C) _id
   D) All strings

