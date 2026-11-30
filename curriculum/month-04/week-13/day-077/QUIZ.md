# Quiz — Day 77: Indexes, Aggregation Pipeline Basics & Performance

**Q1.** What does COLLSCAN mean in MongoDB explain() output?
   A) Fast index scan
   B) Slow full collection scan
   C) Collection deleted
   D) Connection closed

**Q2.** Which aggregation stage should usually come first to shrink data early?
   A) $sort
   B) $match
   C) $group
   D) $unwind

**Q3.** Which aggregation stage groups documents and computes $sum / $avg?
   A) $project
   B) $group
   C) $limit
   D) $lookup

**Q4.** What is the trade-off of adding too many indexes?
   A) Slows down writes (insert/update) and uses extra RAM/disk
   B) Breaks GET queries
   C) Deletes documents
   D) Disables auth

**Q5.** What does { unique: true } on a compound index guarantee?
   A) Each combination of the indexed fields is unique
   B) Strings are uppercase
   C) Auto-populates refs
   D) Runs cron

---
## Answer Key
- **Q1:** B (Slow full collection scan)
- **Q2:** B ($match)
- **Q3:** B ($group)
- **Q4:** A (Slows down writes (insert/update) and uses extra RAM/disk)
- **Q5:** A (Each combination of the indexed fields is unique)
