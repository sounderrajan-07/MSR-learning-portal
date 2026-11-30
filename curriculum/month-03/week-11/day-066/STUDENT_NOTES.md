# Day 66: Mini Project Lab: Express.js Notes API

**Schedule:** Month 3 • Week 11 • Day 66 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P10: a modular Express Notes REST API with CRUD endpoints, search/tag filtering, pagination, ApiError, and centralized error handling.

## 2. Key Takeaways
- Structure the Notes API into routes/, controllers/, and middleware/ folders.
- Validate title/content on POST and return 400 if missing.
- Return 404 ApiError when updating or deleting a non-existent note ID.
- Verify all 5 CRUD endpoints plus error cases in Postman.

## 3. Hands-On Practice Programs
### Program 1: Notes Controller Create & List
```javascript
const notes = [];
export const createNote = (req, res) => {
  const { title, body = '' } = req.body;
  if (!title?.trim()) return res.status(400).json({ success: false, message: 'Title required' });
  const note = { id: String(Date.now()), title: title.trim(), body };
  notes.push(note);
  res.status(201).json({ success: true, data: note });
};
```
- **Expected Output:** `Validates title and returns 201 Created with new note.`
- **Explanation:** Clean controller logic for P10 Notes API.

### Program 2: 404 Guard on Single Note Lookup
```javascript
const findNoteOr404 = (list, id) => {
  const found = list.find(n => n.id === id);
  if (!found) throw new Error('Note not found');
  return found;
};
```
- **Expected Output:** `Throws clean error when note ID does not exist.`
- **Explanation:** Reusable lookup helper for GET/:id, PATCH/:id, DELETE/:id.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P10): Express Notes API
- **Endpoints:** `GET /api/v1/notes`, `POST /api/v1/notes`, `PATCH /api/v1/notes/:id`, `DELETE /api/v1/notes/:id`.
- **Quality:** Input validation (title required), 404 when ID not found, query filtering by `tag`, and Postman verification.
