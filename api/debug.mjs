// Step-by-step import diagnostic to find the crashing module
export default async function handler(req, res) {
  const results = [];

  // Step 1: config/env.js
  try {
    await import('../server/config/env.js');
    results.push({ step: 1, module: 'config/env.js', ok: true });
  } catch (e) {
    results.push({ step: 1, module: 'config/env.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 2: config/prisma.js
  try {
    await import('../server/config/prisma.js');
    results.push({ step: 2, module: 'config/prisma.js', ok: true });
  } catch (e) {
    results.push({ step: 2, module: 'config/prisma.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 3: config/db.js
  try {
    await import('../server/config/db.js');
    results.push({ step: 3, module: 'config/db.js', ok: true });
  } catch (e) {
    results.push({ step: 3, module: 'config/db.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 4: models/prismaAdapter.js
  try {
    await import('../server/models/prismaAdapter.js');
    results.push({ step: 4, module: 'models/prismaAdapter.js', ok: true });
  } catch (e) {
    results.push({ step: 4, module: 'models/prismaAdapter.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 5: models/index.js
  try {
    await import('../server/models/index.js');
    results.push({ step: 5, module: 'models/index.js', ok: true });
  } catch (e) {
    results.push({ step: 5, module: 'models/index.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 6: config/upload.js
  try {
    await import('../server/config/upload.js');
    results.push({ step: 6, module: 'config/upload.js', ok: true });
  } catch (e) {
    results.push({ step: 6, module: 'config/upload.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 7: middleware/rateLimit.middleware.js
  try {
    await import('../server/middleware/rateLimit.middleware.js');
    results.push({ step: 7, module: 'middleware/rateLimit.middleware.js', ok: true });
  } catch (e) {
    results.push({ step: 7, module: 'middleware/rateLimit.middleware.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 8: app.js (createApp)
  try {
    await import('../server/app.js');
    results.push({ step: 8, module: 'app.js', ok: true });
  } catch (e) {
    results.push({ step: 8, module: 'app.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 9: seeders/seed.js
  try {
    await import('../server/seeders/seed.js');
    results.push({ step: 9, module: 'seeders/seed.js', ok: true });
  } catch (e) {
    results.push({ step: 9, module: 'seeders/seed.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  // Step 10: index.js (full handler)
  try {
    await import('../server/index.js');
    results.push({ step: 10, module: 'index.js', ok: true });
  } catch (e) {
    results.push({ step: 10, module: 'index.js', ok: false, error: e.message });
    return res.status(200).json({ results });
  }

  res.status(200).json({ allPassed: true, results });
}
