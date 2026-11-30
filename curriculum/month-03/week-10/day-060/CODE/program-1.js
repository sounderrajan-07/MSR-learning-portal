import fs from 'node:fs/promises';
async function loadTasks(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch { return []; }
}
console.log(typeof loadTasks);
