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
    // 1. Landing data
    const landing = await request('/public/landing');
    assert.equal(landing.status, 200);
    assert.equal(landing.data.data.courses.length, 8);
    assert.ok(landing.data.data.testimonials.length >= 3);

    // 2. Contact form
    const contact = await request('/public/contact', {
      method: 'POST',
      body: {
        name: 'Test Prospect',
        email: 'prospect@example.com',
        message: 'Interested in enrolling in the Agentic AI cohort.',
      },
    });
    assert.equal(contact.status, 200);

    // 3. Student login & dashboard
    const login = await request('/auth/login', {
      method: 'POST',
      body: { email: 'student@demo.com', password: 'Student@123' },
    });
    assert.equal(login.status, 200);
    const token = login.data.data.accessToken;

    const dashboard = await request('/student/dashboard', { token });
    assert.equal(dashboard.status, 200);
    assert.equal(dashboard.data.data.courseCards.length, 2);
    assert.ok(dashboard.data.data.streak.currentStreak >= 1);
    assert.equal(dashboard.data.data.weeklyStudyChart.length, 7);

    // 4. Profile update
    const profileRes = await request('/student/profile', {
      method: 'PUT',
      token,
      body: {
        bio: 'Updated Phase 2 Bio',
        dailyGoalMinutes: 90,
        skills: ['JavaScript', 'Python', 'React', 'Node.js'],
      },
    });
    assert.equal(profileRes.status, 200);
    assert.equal(profileRes.data.data.user.dailyGoalMinutes, 90);

    // 5. Notifications
    const notifs = await request('/student/notifications', { token });
    assert.equal(notifs.status, 200);
    assert.ok(notifs.data.data.notifications.length >= 1);

    console.log('ALL PHASE 2 TESTS PASSED (5/5 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 2 TEST FAILED:', err);
  process.exit(1);
});
