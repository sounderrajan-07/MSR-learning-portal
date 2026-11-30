import bcrypt from 'bcryptjs';
const hash = await bcrypt.hash('Student@123', 10);
const ok = await bcrypt.compare('Student@123', hash);
console.log('Verified:', ok, 'Prefix:', hash.slice(0, 4));
