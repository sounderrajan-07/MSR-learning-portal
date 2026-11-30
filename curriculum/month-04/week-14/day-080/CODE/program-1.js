import jwt from 'jsonwebtoken';
const secret = 'demo_secret_key_32_characters_long';
const token = jwt.sign({ sub: 'user_1', role: 'student' }, secret, { expiresIn: '15m' });
const decoded = jwt.verify(token, secret);
console.log(decoded.sub, decoded.role);
