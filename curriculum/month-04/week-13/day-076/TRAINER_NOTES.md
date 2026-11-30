# Trainer Notes — Day 76: Data Modeling: Embedding vs Referencing & populate()

**Schedule:** Month 4 • Week 13 • Day 76 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Choose between embedding subdocuments (1-to-few) vs ObjectId referencing (1-to-many / many-to-many) and resolve references cleanly with .populate().
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Embed bounded subdocuments (1-to-few) that are always read together with the parent.
- Reference (ObjectId + ref) unbounded arrays (1-to-many) or shared entities to avoid 16MB doc limits.
- Always pass a field projection to .populate("author", "name email") so secrets like passwordHash are never joined.
- Avoid deeply nested multi-level populates on hot list endpoints.

## Live Demo Code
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
