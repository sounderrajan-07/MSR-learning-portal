const totalItems = (cart) => cart.reduce((s, i) => s + i.qty, 0);
console.log(totalItems([{ qty: 2 }, { qty: 3 }]));
