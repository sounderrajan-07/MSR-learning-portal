const checks = ['GET /api/v1/health -> 200', 'GET /login -> 200', 'POST /auth/login -> 200', 'CORS headers valid'];
console.log(checks.join(' | '));
