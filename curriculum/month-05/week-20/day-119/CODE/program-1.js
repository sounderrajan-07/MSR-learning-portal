function validatePrompt(prompt) {
  const clean = String(prompt || '').trim();
  if (!clean || clean.length > 2000) throw new Error('Prompt must be 1-2000 characters');
  return clean;
}
console.log(validatePrompt('Explain React useEffect in Tamil'));
