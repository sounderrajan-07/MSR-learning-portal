const user = { name: 'Karthik', role: 'student', xp: 100 };
const updated = { ...user, xp: user.xp + 50 };
const { name, xp } = updated;
console.log(`${name} now has ${xp} XP`);
