const lowStock = (products) => products.filter(p => p.stock <= 5);
console.log(lowStock([{ title: 'A', stock: 2 }, { title: 'B', stock: 20 }]));
