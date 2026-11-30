# Quiz — Day 76: Data Modeling: Embedding vs Referencing & populate()

**Q1.** When should you prefer Referencing over Embedding?
   A) When child items can grow unbounded (thousands of comments)
   B) For 2 address fields
   C) When data is never queried
   D) For booleans

**Q2.** Why pass a second argument to .populate("author", "name")?
   A) Selects only safe public fields like name
   B) Sorts results
   C) Limits to 1 doc
   D) Enables write

**Q3.** What is the maximum BSON document size in MongoDB?
   A) 1MB
   B) 16MB
   C) 100MB
   D) 1GB

**Q4.** Which schema type stores a reference ID in Mongoose?
   A) Schema.Types.ObjectId
   B) Schema.Types.Buffer
   C) Schema.Types.Mixed
   D) Schema.Types.Map

**Q5.** What is an advantage of Embedding subdocuments?
   A) Retrieved in a single atomic read without joins
   B) Infinite doc size
   C) No schema needed
   D) Auto-deletes

---
## Answer Key
- **Q1:** A (When child items can grow unbounded (thousands of comments))
- **Q2:** A (Selects only safe public fields like name)
- **Q3:** B (16MB)
- **Q4:** A (Schema.Types.ObjectId)
- **Q5:** A (Retrieved in a single atomic read without joins)
