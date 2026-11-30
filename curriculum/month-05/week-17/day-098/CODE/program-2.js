// After Admin updates a course:
// await Promise.all([redis.del('msr:catalog'), redis.del(`msr:course:${id}`)]);
console.log('Invalidate related keys on DB mutation');
