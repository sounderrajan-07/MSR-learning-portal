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

    // 1. My Courses returns 2 enrolled and 6 locked
    const myCourses = await request('/courses/my-courses', { token });
    assert.equal(myCourses.status, 200);
    assert.equal(myCourses.data.data.enrolled.length, 2);
    assert.equal(myCourses.data.data.lockedCourses.length, 6);

    const courseId = myCourses.data.data.enrolled[0].course._id;
    const lockedId = myCourses.data.data.lockedCourses[0]._id;

    // 2. Course content & roadmap
    const content = await request(`/courses/${courseId}/content`, { token });
    assert.equal(content.status, 200);
    const lessonId = content.data.data.lessons[0]._id;

    // 3. Unenrolled course lesson blocked (403)
    const blocked = await request(`/courses/${lockedId}/lessons/${lessonId}`, { token });
    assert.equal(blocked.status, 403);

    // 4. Lesson detail, bookmark, personal note, mark complete
    const lessonDetail = await request(`/courses/${courseId}/lessons/${lessonId}`, { token });
    assert.equal(lessonDetail.status, 200);
    assert.equal(lessonDetail.data.data.lesson.dayNumber, 1);

    const bookmark = await request(`/courses/${courseId}/lessons/${lessonId}/bookmark`, {
      method: 'POST',
      token,
    });
    assert.equal(bookmark.status, 200);
    assert.equal(bookmark.data.data.isBookmarked, true);

    const note = await request(`/courses/${courseId}/lessons/${lessonId}/notes`, {
      method: 'PUT',
      token,
      body: { content: 'Key takeaway: always handle async/await errors.' },
    });
    assert.equal(note.status, 200);

    const complete = await request(`/courses/${courseId}/lessons/${lessonId}/complete`, {
      method: 'POST',
      token,
    });
    assert.equal(complete.status, 200);
    assert.equal(complete.data.data.isCompleted, true);
    assert.ok(complete.data.data.completionPercent > 0);

    console.log('ALL PHASE 3 TESTS PASSED (7/7 assertions verified)');
  } finally {
    server.close();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('PHASE 3 TEST FAILED:', err);
  process.exit(1);
});
