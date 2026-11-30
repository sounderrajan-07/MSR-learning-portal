# Day 77: Indexes, Aggregation Pipeline Basics & Performance

**Schedule:** Month 4 • Week 13 • Day 77 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Accelerate queries with single and compound indexes, inspect query plans with explain(), and compute analytics using MongoDB Aggregation Pipeline ($match, $group, $sort, $project).

## 2. Key Takeaways
- Indexes turn slow full-collection scans (COLLSCAN) into fast index scans (IXSCAN).
- Create compound indexes matching your most frequent filter + sort queries.
- In Aggregation Pipelines, place $match and $limit as early as possible to reduce pipeline volume.
- Avoid over-indexing write-heavy collections since every insert/update maintains indexes.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Indexes & Aggregation Pipeline
- **Index ஏன்?** Index இல்லாவிட்டால் DB முழு collection-ஐயும் (COLLSCAN) தேடும்; Index இருந்தால் புத்தகத்தின் Index போல நேரடியாக (IXSCAN) விரைவில் எடுக்கும்!
- **Aggregation Pipeline:** `$match` (filter) -> `$group` (sum/count/avg) -> `$sort` -> `$limit`. முதலில் `$match` போடுவதே சிறந்தது!
