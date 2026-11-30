const toOrderItem = (product, qty) => ({
  productId: product.id,
  title: product.title,
  unitPrice: product.price,
  qty,
  lineTotal: product.price * qty,
});
console.log(toOrderItem({ id: 'p1', title: 'Mouse', price: 799 }, 2));
