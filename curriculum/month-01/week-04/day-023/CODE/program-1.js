function loadState(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
