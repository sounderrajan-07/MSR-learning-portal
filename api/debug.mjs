// Diagnostic: test each import that app.js makes
export default async function handler(req, res) {
  const results = [];
  const imports = [
    ['express', 'express'],
    ['cors', 'cors'],
    ['helmet', 'helmet'],
    ['morgan', 'morgan'],
    ['cookie-parser', 'cookie-parser'],
    ['compression', 'compression'],
    ['routes/auth.routes.js', '../server/routes/auth.routes.js'],
    ['routes/course.routes.js', '../server/routes/course.routes.js'],
    ['routes/admin.routes.js', '../server/routes/admin.routes.js'],
    ['routes/public.routes.js', '../server/routes/public.routes.js'],
    ['routes/student.routes.js', '../server/routes/student.routes.js'],
    ['routes/problem.routes.js', '../server/routes/problem.routes.js'],
    ['routes/assignment.routes.js', '../server/routes/assignment.routes.js'],
    ['routes/gamification.routes.js', '../server/routes/gamification.routes.js'],
    ['routes/revenue.routes.js', '../server/routes/revenue.routes.js'],
    ['routes/community.routes.js', '../server/routes/community.routes.js'],
    ['middleware/error.middleware.js', '../server/middleware/error.middleware.js'],
  ];

  for (const [name, path] of imports) {
    try {
      await import(path);
      results.push({ module: name, ok: true });
    } catch (e) {
      results.push({ module: name, ok: false, error: e.message.substring(0, 200) });
      return res.status(200).json({ failedAt: name, results });
    }
  }

  res.status(200).json({ allPassed: true, results });
}
