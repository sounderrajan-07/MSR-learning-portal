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

    // 1. AI Assistant
    const ai = await request('/ai/assistant', {
      method: 'POST',
      token: studentToken,
      body: { question: 'Explain async/await in JavaScript' },
    });
    assert.equal(ai.status, 200);
    assert.ok(ai.data.data.reply.length > 10);

    // 2. Global search
    const search = await request('/search?q=ES6', { token: studentToken });
    assert.equal(search.status, 200);
    assert.ok(search.data.data.lessons.length >= 1);

    // 3. Lesson Doubt & Admin Reply
    const lessonId = search.data.data.lessons[0]._id;
    const courseId = search.data.data.lessons[0].course;

    const doubt = await request(`/courses/${courseId}/lessons/${lessonId}/doubts`, {
      method: 'POST',
      token: studentToken,
      body: { question: 'When should I use Promise.all vs sequential await?' },
    });
    assert.equal(doubt.status, 201);

    const reply = await request(`/admin/doubts/${doubt.data.data.doubt._id}/reply`, {
      method: 'POST',
      token: adminToken,
      body: { message: 'Use Promise.all when tasks are independent and can run concurrently.' },
    });
    assert.equal(reply.status, 200);
    assert.equal(reply.data.data.doubt.status, 'answered');

    // 4. Admin Settings & Backup
    const settings = await request('/admin/settings', {
      method: 'PUT',
      token: adminToken,
      body: { singleActiveSession: true },
    });
    assert.equal(settings.status, 200);
    assert.equal(settings.data.data.settings.singleActiveSession, true);

    const backup = await request('/admin/backup', { token: adminToken });
    assert.equal(backup.status, 200);
    assert.equal(backup.data.data.courses.length, 8);

    console.log('ALL PHASE 9 TESTS PASSED (6/6 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 9 TEST FAILED:', err);
  process.exit(1);
});
