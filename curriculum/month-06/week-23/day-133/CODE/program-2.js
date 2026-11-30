let inFlight = false;
async function submitOnce(fn) {
  if (inFlight) return;
  inFlight = true;
  try { return await fn(); } finally { inFlight = false; }
}
console.log(typeof submitOnce);
