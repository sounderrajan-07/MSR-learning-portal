# Trainer Notes — Day 66: Mini Project Lab: Express.js Notes API

**Schedule:** Month 3 • Week 11 • Day 66 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P10: a modular Express Notes REST API with CRUD endpoints, search/tag filtering, pagination, ApiError, and centralized error handling.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Structure the Notes API into routes/, controllers/, and middleware/ folders.
- Validate title/content on POST and return 400 if missing.
- Return 404 ApiError when updating or deleting a non-existent note ID.
- Verify all 5 CRUD endpoints plus error cases in Postman.

## Live Demo Code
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
