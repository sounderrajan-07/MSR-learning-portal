Promise.all([Promise.resolve('Users'), Promise.resolve('Courses')])
  .then(([u, c]) => console.log('Loaded:', u, '&', c));
