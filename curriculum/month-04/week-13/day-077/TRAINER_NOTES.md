# Trainer Notes — Day 77: Indexes, Aggregation Pipeline Basics & Performance

**Schedule:** Month 4 • Week 13 • Day 77 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Accelerate queries with single and compound indexes, inspect query plans with explain(), and compute analytics using MongoDB Aggregation Pipeline ($match, $group, $sort, $project).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Indexes turn slow full-collection scans (COLLSCAN) into fast index scans (IXSCAN).
- Create compound indexes matching your most frequent filter + sort queries.
- In Aggregation Pipelines, place $match and $limit as early as possible to reduce pipeline volume.
- Avoid over-indexing write-heavy collections since every insert/update maintains indexes.

## Live Demo Code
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
