const safeFilename = (name) => `${Date.now()}_${name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
console.log(safeFilename('../../my resume (final).pdf'));
