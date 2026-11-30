function buildProductFilter({ category, maxPrice }) {
  const f = {};
  if (category) f.category = category;
  if (maxPrice) f.price = { lte: Number(maxPrice) };
  return f;
}
console.log(buildProductFilter({ category: 'Electronics', maxPrice: '2000' }));
