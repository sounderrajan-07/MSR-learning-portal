# Solutions — Day 76: Data Modeling: Embedding vs Referencing & populate()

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
