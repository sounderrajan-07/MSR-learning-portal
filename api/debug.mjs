// Diagnostic with string-literal dynamic imports so @vercel/nft bundles each one
export default async function handler(req, res) {
  const results = [];
  const run = async (name, fn) => {
    try {
      await fn();
      results.push({ module: name, ok: true });
      return true;
    } catch (e) {
      results.push({ module: name, ok: false, error: e.message.substring(0, 300) });
      res.status(200).json({ failedAt: name, results });
      return false;
    }
  };

  if (!(await run('error.middleware', () => import('../server/middleware/error.middleware.js')))) return;
  if (!(await run('auth.routes', () => import('../server/routes/auth.routes.js')))) return;
  if (!(await run('course.routes', () => import('../server/routes/course.routes.js')))) return;
  if (!(await run('admin.routes', () => import('../server/routes/admin.routes.js')))) return;
  if (!(await run('public.routes', () => import('../server/routes/public.routes.js')))) return;
  if (!(await run('student.routes', () => import('../server/routes/student.routes.js')))) return;
  if (!(await run('problem.routes', () => import('../server/routes/problem.routes.js')))) return;
  if (!(await run('assignment.routes', () => import('../server/routes/assignment.routes.js')))) return;
  if (!(await run('gamification.routes', () => import('../server/routes/gamification.routes.js')))) return;
  if (!(await run('revenue.routes', () => import('../server/routes/revenue.routes.js')))) return;
  if (!(await run('community.routes', () => import('../server/routes/community.routes.js')))) return;
  if (!(await run('app.js', () => import('../server/app.js')))) return;
  if (!(await run('seed.js', () => import('../server/seeders/seed.js')))) return;

  res.status(200).json({ allPassed: true, results });
}
