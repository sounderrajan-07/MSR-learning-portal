# Day 75: CRUD Operations with Mongoose Models

**Schedule:** Month 4 • Week 13 • Day 75 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Perform Create, Read, Update, and Delete queries using Model.create(), find(), findById(), findByIdAndUpdate({ new: true, runValidators: true }), findByIdAndDelete(), and .lean().

## 2. Key Takeaways
- Pass { new: true, runValidators: true } to findByIdAndUpdate so updated docs are returned and validated.
- Use .lean() on read-only queries to get fast plain JS objects instead of heavy Mongoose documents.
- Check for null when findById / findByIdAndUpdate finds no matching record and throw 404.
- Validate ObjectId format before querying to return 400 instead of 500 CastError.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mongoose CRUD Operations
- **Create:** `await Post.create(req.body)`
- **Read:** `await Post.find({ published: true }).sort('-createdAt').lean()` (`.lean()` memory சேமித்து வேகம் கூட்டும்!).
- **Update:** `await Post.findByIdAndUpdate(id, data, { new: true, runValidators: true })` — `new: true` புதிய document-ஐத் தரும்; `runValidators: true` update-போதும் schema rules சரிபார்க்கும்!
