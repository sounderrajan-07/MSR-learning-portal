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
    const studentLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    const studentToken = studentLogin.data.data.accessToken;

    const adminLogin = await request('/auth/login', {
      method: 'POST',
      body: { email: 'admin@demo.com', password: 'Admin@123' },
    });
    const adminToken = adminLogin.data.data.accessToken;

    // 1. Fetch student assignments (includes homework + 3 final project stages per enrolled course = 8)
    const myAssignments = await request('/assignments/my', { token: studentToken });
    assert.equal(myAssignments.status, 200);
    assert.equal(myAssignments.data.data.assignments.length, 8);
    const first = myAssignments.data.data.assignments[0];

    // 2. Submit assignment via GitHub + Live Demo link
    const submitRes = await request(`/courses/${first.course._id}/assignments/${first._id}/submit`, {
      method: 'POST',
      token: studentToken,
      body: {
        githubUrl: 'https://github.com/demo/msr-project',
        liveDemoUrl: 'https://demo.msrlearning.com',
        description: 'Completed all requirements.',
      },
    });
    assert.equal(submitRes.status, 200);
    const submissionId = submitRes.data.data.submission._id;
    assert.equal(submitRes.data.data.submission.status, 'submitted');

    // 3. Student cannot grade their own submission (403)
    const studentGrade = await request(`/admin/submissions/${submissionId}/grade`, {
      method: 'POST',
      token: studentToken,
      body: { marks: 100 },
    });
    assert.equal(studentGrade.status, 403);

    // 4. Admin grades submission & student receives notification
    const adminGrade = await request(`/admin/submissions/${submissionId}/grade`, {
      method: 'POST',
      token: adminToken,
      body: { marks: 95, feedback: 'Clean architecture and great UI!', status: 'graded' },
    });
    assert.equal(adminGrade.status, 200);
    assert.equal(adminGrade.data.data.submission.marks, 95);

    const notifs = await request('/student/notifications', { token: studentToken });
    assert.ok(notifs.data.data.notifications.some((n) => n.type === 'grading'));

    console.log('ALL PHASE 5 TESTS PASSED (5/5 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 5 TEST FAILED:', err);
  process.exit(1);
});
