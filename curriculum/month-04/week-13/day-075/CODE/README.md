# Day 75 Code Demos — CRUD Operations with Mongoose Models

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
