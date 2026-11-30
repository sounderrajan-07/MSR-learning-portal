# Day 76: Data Modeling: Embedding vs Referencing & populate()

**Schedule:** Month 4 • Week 13 • Day 76 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Choose between embedding subdocuments (1-to-few) vs ObjectId referencing (1-to-many / many-to-many) and resolve references cleanly with .populate().

## 2. Key Takeaways
- Embed bounded subdocuments (1-to-few) that are always read together with the parent.
- Reference (ObjectId + ref) unbounded arrays (1-to-many) or shared entities to avoid 16MB doc limits.
- Always pass a field projection to .populate("author", "name email") so secrets like passwordHash are never joined.
- Avoid deeply nested multi-level populates on hot list endpoints.

## 3. Hands-On Practice Programs
### Program 1: Referencing Author in Post Schema
```javascript
import mongoose from 'mongoose';
const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});
console.log(postSchema.path('author').options.ref);
```
- **Expected Output:** `User`
- **Explanation:** Links Post.author to the User model via ObjectId ref.

### Program 2: Safe Field-Projected populate()
```javascript
// const posts = await Post.find().populate('author', 'name avatar').lean();
```
- **Expected Output:** `Joins only author.name and author.avatar without passwordHash.`
- **Explanation:** Prevents leaking sensitive user fields during population.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Embedding vs Referencing & `populate()`
- **Embedding:** சிறிய, பிரிக்க முடியாத data (எ.கா. User-இன் Address அல்லது Order items) — ஒரே query-இல் கிடைக்கும்.
- **Referencing (`ObjectId` + `ref`):** பல இடங்களில் பகிரப்படும் அல்லது எல்லையற்ற வளரும் data (எ.கா. Course -> 144 Lessons, Post -> 1000 Comments).
- **`populate()`:** `await Post.find().populate('author', 'name avatar')` மூலம் ID-க்குப் பதிலாக Author details-ஐப் பெறலாம்.
