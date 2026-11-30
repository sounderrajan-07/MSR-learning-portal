const items = [{ text: 'HTML', done: true }, { text: 'Todo Lab', done: false }];
const remaining = items.filter(t => !t.done).length;
console.log(`${remaining} task(s) left`);
