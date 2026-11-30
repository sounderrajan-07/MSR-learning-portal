const isProd = process.env.NODE_ENV === 'production';
const payload = { success: false, message: 'Server error', ...(isProd ? {} : { stack: 'trace' }) };
console.log(payload);
