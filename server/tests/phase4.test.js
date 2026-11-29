import assert from 'node:assert/strict';
import http from 'node:http';
import { connectDB, disconnectDB } from '../config/db.js';
import { createApp } from '../app.js';
import { seedDatabase } from '../seeders/seed.js';

async function runTests() {
  await connectDB();
  await seedDatabase({ silent: true });

  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://localhost:${port}/api/v1`;

  const request = async (path, { method = 'GET', body, token } = {}) => {
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const data = await res.json();
    return { status: res.status, data };
  };

  try {
    const login = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    const token = login.data.data.accessToken;

    // 1. Playground JS execution
    const run = await request('/playground/run', {
      method: 'POST',
      token,
      body: { language: 'javascript', code: 'console.log(2 + 40);' },
    });
    assert.equal(run.status, 200);
    assert.equal(run.data.data.stdout, '42');

    // 2. Enrolled course problems & locked solution check
    const myCourses = await request('/courses/my-courses', { token });
    const courseId = myCourses.data.data.enrolled[0].course._id;
    const lockedId = myCourses.data.data.lockedCourses[0]._id;

    const problems = await request(`/courses/${courseId}/problems`, { token });
    assert.equal(problems.status, 200);
    assert.equal(problems.data.data.problems.length, 3);
    const problemId = problems.data.data.problems[0]._id;

    // 3. Unenrolled course problems blocked
    const blocked = await request(`/courses/${lockedId}/problems`, { token });
    assert.equal(blocked.status, 403);

    // 4. Problem detail has solutionLocked = true before attempt, then unlocks after submit
    const detailBefore = await request(`/courses/${courseId}/problems/${problemId}`, { token });
    assert.equal(detailBefore.data.data.problem.solutionLocked, true);

    const submitProb = await request(`/courses/${courseId}/problems/${problemId}/submit`, {
      method: 'POST',
      token,
      body: { language: 'javascript', code: 'console.log("0 1");' },
    });
    assert.equal(submitProb.status, 200);

    const detailAfter = await request(`/courses/${courseId}/problems/${problemId}`, { token });
    assert.equal(detailAfter.data.data.problem.solutionLocked, false);

    // 5. Module Quizzes & submission
    const quizzes = await request(`/courses/${courseId}/quizzes`, { token });
    assert.equal(quizzes.status, 200);
    assert.ok(quizzes.data.data.quizzes.length >= 1);
    const quizId = quizzes.data.data.quizzes[0]._id;

    const quizSubmit = await request(`/courses/${courseId}/quizzes/${quizId}/submit`, {
      method: 'POST',
      token,
      body: { answers: [1, 1] },
    });
    assert.equal(quizSubmit.status, 200);
    assert.equal(quizSubmit.data.data.attempt.passed, true);
    assert.equal(quizSubmit.data.data.attempt.percent, 100);

    console.log('ALL PHASE 4 TESTS PASSED (6/6 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 4 TEST FAILED:', err);
  process.exit(1);
});
