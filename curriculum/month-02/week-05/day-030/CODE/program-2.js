const movies = [{ title: 'Vikram', year: 2022 }, { title: 'Leo', year: 2023 }];
const labels = movies.map(m => `${m.title} (${m.year})`);
console.log(labels.join(' | '));
