const toSlug = (t) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
console.log(toSlug('MERN Stack Blog API!'));
