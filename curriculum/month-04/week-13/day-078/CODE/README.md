# Day 78 Code Demos — Mini Project Lab: Blog API with Users, Posts & Comments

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
