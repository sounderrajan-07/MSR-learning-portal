# Trainer Notes — Day 78: Mini Project Lab: Blog API with Users, Posts & Comments

**Schedule:** Month 4 • Week 13 • Day 78 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P12: a database-backed Blog API featuring User, Post, and Comment models, ObjectId references, .populate(), pagination, and aggregation comment counts.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Connect 3 related models (User, Post, Comment) using ObjectId references.
- Index Post.slug and Comment.post for fast post detail loading.
- Project only public author fields in .populate().
- Return paginated posts with total count metadata.

## Live Demo Code
### Program 1: Blog Post + Comment Schema Pair
```javascript
// Post: { title, slug, content, author: ObjectId(User), tags: [String] }
// Comment: { post: ObjectId(Post), author: ObjectId(User), text }
console.log('Blog relational model ready');
```
- **Expected Output:** `Blog relational model ready`
- **Explanation:** Avoids 16MB document bloat by storing comments in their own collection.

### Program 2: Slug Generator Helper
```javascript
const toSlug = (t) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
console.log(toSlug('MERN Stack Blog API!'));
```
- **Expected Output:** `mern-stack-blog-api`
- **Explanation:** Creates clean URL-friendly slugs for blog posts.
