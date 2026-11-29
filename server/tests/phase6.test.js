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
    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await res.json() : await res.arrayBuffer();
    return { status: res.status, data, contentType };
  };

  try {
    const login = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    const token = login.data.data.accessToken;

    // 1. Gamification summary & buy streak freeze
    const summary = await request('/gamification/summary', { token });
    assert.equal(summary.status, 200);
    assert.ok(summary.data.data.badges.length >= 6);

    const freeze = await request('/gamification/buy-freeze', { method: 'POST', token });
    assert.equal(freeze.status, 200);
    assert.equal(freeze.data.data.freezesAvailable, 3);

    // 2. Complete all 3 lessons in enrolled course 1, then claim certificate
    const myCourses = await request('/courses/my-courses', { token });
    const courseId = myCourses.data.data.enrolled[0].course._id;
    const content = await request(`/courses/${courseId}/content`, { token });
    for (const l of content.data.data.lessons) {
      await request(`/courses/${courseId}/lessons/${l._id}/complete`, { method: 'POST', token });
    }

    const claim = await request(`/courses/${courseId}/certificate/claim`, { method: 'POST', token });
    assert.equal(claim.status, 201);
    const verificationId = claim.data.data.certificate.verificationId;
    assert.ok(verificationId.startsWith('MSR-'));

    // 3. Public certificate verify & PDF download
    const verify = await request(`/certificates/verify/${verificationId}`);
    assert.equal(verify.status, 200);
    assert.equal(verify.data.data.certificate.status, 'valid');

    const pdf = await request(`/certificates/${verificationId}/pdf`);
    assert.equal(pdf.status, 200);
    assert.ok(pdf.contentType.includes('application/pdf'));
    assert.ok(pdf.data.byteLength > 500);

    console.log('ALL PHASE 6 TESTS PASSED (5/5 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 6 TEST FAILED:', err);
  process.exit(1);
});
