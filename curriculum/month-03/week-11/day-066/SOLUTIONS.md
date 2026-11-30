# Solutions — Day 66: Mini Project Lab: Express.js Notes API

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
