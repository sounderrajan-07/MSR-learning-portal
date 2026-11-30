# Day 78: Mini Project Lab: Blog API with Users, Posts & Comments

**Schedule:** Month 4 • Week 13 • Day 78 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P12: a database-backed Blog API featuring User, Post, and Comment models, ObjectId references, .populate(), pagination, and aggregation comment counts.

## 2. Key Takeaways
- Connect 3 related models (User, Post, Comment) using ObjectId references.
- Index Post.slug and Comment.post for fast post detail loading.
- Project only public author fields in .populate().
- Return paginated posts with total count metadata.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P12): Blog API (Users, Posts & Comments)
- **Models:** `User`, `Post` (author ref), `Comment` (post ref, author ref).
- **Queries:** `GET /posts` with pagination & `populate('author', 'name')`, `POST /posts/:id/comments`.
