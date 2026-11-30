# Teaching Script — Day 78: Mini Project Lab: Blog API with Users, Posts & Comments

## Opening Hook (5 min)
"Today on Day 78, we master **Mini Project Lab: Blog API with Users, Posts & Comments** — Build P12: a database-backed Blog API featuring User, Post, and Comment models, ObjectId references, .populate(), pagination, and aggregation comment counts."

## Concept Walkthrough
- Connect 3 related models (User, Post, Comment) using ObjectId references.
- Index Post.slug and Comment.post for fast post detail loading.
- Project only public author fields in .populate().
- Return paginated posts with total count metadata.

## Live Coding Walkthrough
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
