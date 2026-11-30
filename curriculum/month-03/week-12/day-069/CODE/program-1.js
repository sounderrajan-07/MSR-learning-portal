const allowed = ['http://localhost:5173', 'https://msr-learning-portal.vercel.app'];
const corsOptions = {
  origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('CORS blocked'))),
  credentials: true,
};
console.log('CORS whitelist configured for', allowed.length, 'origins');
