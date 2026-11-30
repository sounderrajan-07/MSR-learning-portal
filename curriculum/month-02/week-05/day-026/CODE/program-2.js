const cart = [{ price: 499, qty: 2 }, { price: 299, qty: 1 }];
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log('Total:', total);
