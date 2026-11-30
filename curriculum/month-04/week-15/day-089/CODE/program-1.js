function computeOrderTotal(dbProducts, cartItems) {
  return cartItems.reduce((sum, item) => {
    const prod = dbProducts.find(p => p.id === item.productId);
    if (!prod) throw new Error('Invalid product');
    return sum + prod.price * Math.max(1, item.qty);
  }, 0);
}
console.log(computeOrderTotal([{ id: '1', price: 500 }], [{ productId: '1', qty: 2 }]));
