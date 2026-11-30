// Diagnostic: test each server route/middleware import (resolving from server/)
export default async function handler(req, res) {
  const results = [];
  const imports = [
    ['middleware/error.middleware.js', '../server/middleware/error.middleware.js'],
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
    ['app.js', '../server/app.js'],
    ['seeders/seed.js', '../server/seeders/seed.js'],
  ];

  for (const [name, modPath] of imports) {
    try {
      await import(modPath);
      results.push({ module: name, ok: true });
    } catch (e) {
      results.push({ module: name, ok: false, error: e.message.substring(0, 300) });
      return res.status(200).json({ failedAt: name, results });
    }
  }

  res.status(200).json({ allPassed: true, results });
}
