# Trainer Notes — Day 75: CRUD Operations with Mongoose Models

**Schedule:** Month 4 • Week 13 • Day 75 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Perform Create, Read, Update, and Delete queries using Model.create(), find(), findById(), findByIdAndUpdate({ new: true, runValidators: true }), findByIdAndDelete(), and .lean().
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Pass { new: true, runValidators: true } to findByIdAndUpdate so updated docs are returned and validated.
- Use .lean() on read-only queries to get fast plain JS objects instead of heavy Mongoose documents.
- Check for null when findById / findByIdAndUpdate finds no matching record and throw 404.
- Validate ObjectId format before querying to return 400 instead of 500 CastError.

## Live Demo Code
### Program 1: Safe Update with new & runValidators
```javascript
// const updated = await Course.findByIdAndUpdate(
//   req.params.id,
//   { $set: { title: req.body.title } },
//   { new: true, runValidators: true }
// );
// if (!updated) throw new ApiError(404, 'Course not found');
console.log('Update options: { new: true, runValidators: true }');
```
- **Expected Output:** `Update options: { new: true, runValidators: true }`
- **Explanation:** Ensures schema rules apply on PATCH/PUT updates.

### Program 2: Fast Read Query with .lean()
```javascript
// const courses = await Course.find({ isPublished: true }).select('title slug price').sort('order').lean();
```
- **Expected Output:** `Returns lightweight plain JS objects projected to 3 fields.`
- **Explanation:** Combines .select(), .sort(), and .lean() for optimal API latency.
