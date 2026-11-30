const isLocked = (user) => Boolean(user.lockUntil && new Date(user.lockUntil) > new Date());
console.log(isLocked({ lockUntil: new Date(Date.now() + 60000) }));
