# Quiz — Day 75: CRUD Operations with Mongoose Models

**Q1.** What does { new: true } do in findByIdAndUpdate?
   A) Creates a new collection
   B) Returns the modified document rather than the original
   C) Skips validation
   D) Deletes old doc

**Q2.** Why pass runValidators: true on updates?
   A) Mongoose skips schema validators on update by default
   B) Faster writes
   C) Enables CORS
   D) Adds timestamps

**Q3.** What does .lean() do on a read query?
   A) Returns plain JS objects without Mongoose hydration overhead
   B) Compresses DB
   C) Deletes nulls
   D) Encrypts fields

**Q4.** What does findById(nonExistentId) return?
   A) Throws 404
   B) null
   C) []
   D) false

**Q5.** Which method removes a document by ID and returns it?
   A) findByIdAndDelete
   B) removeId
   C) dropOne
   D) erase

---
## Answer Key
- **Q1:** B (Returns the modified document rather than the original)
- **Q2:** A (Mongoose skips schema validators on update by default)
- **Q3:** A (Returns plain JS objects without Mongoose hydration overhead)
- **Q4:** B (null)
- **Q5:** A (findByIdAndDelete)
