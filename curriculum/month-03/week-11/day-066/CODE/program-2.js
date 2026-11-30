const findNoteOr404 = (list, id) => {
  const found = list.find(n => n.id === id);
  if (!found) throw new Error('Note not found');
  return found;
};
