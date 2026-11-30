const notes = [];
export const createNote = (req, res) => {
  const { title, body = '' } = req.body;
  if (!title?.trim()) return res.status(400).json({ success: false, message: 'Title required' });
  const note = { id: String(Date.now()), title: title.trim(), body };
  notes.push(note);
  res.status(201).json({ success: true, data: note });
};
