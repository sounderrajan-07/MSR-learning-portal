function buildSearchUrl(base, query) {
  const clean = query.trim();
  if (!clean) throw new Error('Enter a search term');
  return `${base}?q=${encodeURIComponent(clean)}`;
}
console.log(buildSearchUrl('https://api.example.com/movies', 'Spider Man'));
