function assertStock(product, requestedQty) {
  if (product.stock < requestedQty) throw new Error(`Only ${product.stock} left for ${product.title}`);
  return true;
}
console.log(assertStock({ title: 'Keyboard', stock: 5 }, 2));
