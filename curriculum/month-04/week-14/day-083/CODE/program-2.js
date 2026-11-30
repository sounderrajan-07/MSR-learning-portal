function sanitizeObj(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !k.startsWith('$') && !k.includes('.')));
}
console.log(sanitizeObj({ email: 'a@b.com', $ne: 1 }));
