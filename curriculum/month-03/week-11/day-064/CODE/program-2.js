const items = [{ title: 'React', level: 'mid' }, { title: 'HTML', level: 'beginner' }];
const level = 'beginner';
console.log(items.filter(i => !level || i.level === level));
