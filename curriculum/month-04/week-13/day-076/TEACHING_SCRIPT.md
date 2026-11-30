# Teaching Script — Day 76: Data Modeling: Embedding vs Referencing & populate()

## Opening Hook (5 min)
"Today on Day 76, we master **Data Modeling: Embedding vs Referencing & populate()** — Choose between embedding subdocuments (1-to-few) vs ObjectId referencing (1-to-many / many-to-many) and resolve references cleanly with .populate()."

## Concept Walkthrough
- Embed bounded subdocuments (1-to-few) that are always read together with the parent.
- Reference (ObjectId + ref) unbounded arrays (1-to-many) or shared entities to avoid 16MB doc limits.
- Always pass a field projection to .populate("author", "name email") so secrets like passwordHash are never joined.
- Avoid deeply nested multi-level populates on hot list endpoints.

## Live Coding Walkthrough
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
