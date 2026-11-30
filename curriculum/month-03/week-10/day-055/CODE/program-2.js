console.log('1: Start');
setTimeout(() => console.log('3: Async callback'), 0);
Promise.resolve().then(() => console.log('2: Microtask'));
