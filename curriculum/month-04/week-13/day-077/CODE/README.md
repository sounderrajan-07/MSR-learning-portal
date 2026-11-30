# Day 77 Code Demos — Indexes, Aggregation Pipeline Basics & Performance

### Program 1: Compound Index Definition
```javascript
// lessonSchema.index({ course: 1, dayNumber: 1 }, { unique: true });
console.log('Compound unique index on (course, dayNumber) ensures fast ordered lookups.');
```
- **Expected Output:** `Compound unique index on (course, dayNumber) ensures fast ordered lookups.`
- **Explanation:** Prevents duplicate dayNumbers per course and speeds up syllabus queries.

### Program 2: Revenue Analytics Aggregation Pipeline
```javascript
const pipeline = [
  { $match: { status: 'paid' } },
  { $group: { _id: '$course', revenue: { $sum: '$amount' }, count: { $sum: 1 } } },
  { $sort: { revenue: -1 } },
];
console.log('Stages:', pipeline.length);
```
- **Expected Output:** `Stages: 3`
- **Explanation:** Computes per-course revenue sorted highest first.
