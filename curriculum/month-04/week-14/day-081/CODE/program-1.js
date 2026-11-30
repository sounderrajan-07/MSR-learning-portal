function extractToken(req) {
  const auth = req.headers?.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return req.cookies?.accessToken || null;
}
console.log(extractToken({ headers: { authorization: 'Bearer abc123' } }));
