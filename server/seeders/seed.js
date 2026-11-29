import bcrypt from 'bcryptjs';
import {
  User,
  Course,
  Module,
  Lesson,
  Problem,
  Assignment,
  Enrollment,
  Progress,
  Streak,
  Badge,
  Notification,
  Announcement,
  Setting,
  Quiz,
} from '../models/index.js';
import { COURSES_SEED } from './coursesData.js';
import { loadSixMonthMernCurriculum } from './mernCurriculumSync.js';
import { WEEK1_QUIZZES, WEEK1_PROBLEMS, WEEK1_ASSIGNMENTS } from './week1ExtrasSync.js';
import { connectDB, disconnectDB } from '../config/db.js';

const BADGES_SEED = [
  { code: 'FIRST_LESSON', name: 'First Step', description: 'Completed your first daily lesson.', icon: 'book-open', category: 'lesson', xpBonus: 25 },
  { code: 'STREAK_3', name: '3-Day Spark', description: 'Maintained a 3-day learning streak.', icon: 'flame', category: 'streak', xpBonus: 50 },
  { code: 'STREAK_7', name: '7-Day Warrior', description: 'Maintained a 7-day learning streak.', icon: 'flame', category: 'streak', xpBonus: 150 },
  { code: 'STREAK_30', name: '30-Day Legend', description: 'Maintained a 30-day learning streak.', icon: 'trophy', category: 'streak', xpBonus: 500 },
  { code: 'PROBLEMS_100', name: 'Centurion Coder', description: 'Solved 100 practice problems.', icon: 'code', category: 'problem', xpBonus: 500 },
  { code: 'COURSE_FINISHER', name: 'Graduate', description: 'Completed an entire course.', icon: 'award', category: 'course', xpBonus: 300 },
];

export async function seedDatabase({ silent = false } = {}) {
  const log = (...args) => {
    if (!silent) console.log('[SEED]', ...args);
  };

  // 1. Platform Settings
  await Setting.findOneAndUpdate(
    { key: 'platform' },
    {
      key: 'platform',
      platformName: 'MSR Learning Portal',
      primaryColor: '#1D4ED8',
      signupMode: 'register_with_approval',
      singleActiveSession: false,
      lockSolutionUntilAttempt: true,
      testimonials: [
        {
          name: 'Ananya Sharma',
          role: 'Full Stack Engineer',
          course: 'Full Stack Web Development (MERN)',
          quote: 'The daily roadmap, coding playground, and project reviews helped me land my first developer role in 4 months.',
        },
        {
          name: 'Rahul Verma',
          role: 'AI Engineer',
          course: 'Generative AI and Application Development',
          quote: 'Building real RAG pipelines and getting mentor feedback on every milestone made all the difference.',
        },
        {
          name: 'Priya Nair',
          role: 'Data Analyst',
          course: 'Data Analytics',
          quote: 'Clear notes, practical SQL problems, and the streak tracker kept me consistent every single day.',
        },
      ],
    },
    { upsert: true, returnDocument: 'after' }
  );

  // 2. Badges
  for (const b of BADGES_SEED) {
    await Badge.findOneAndUpdate({ code: b.code }, b, { upsert: true });
  }

  // 3. Demo Users
  const adminHash = await bcrypt.hash('Admin@123', 12);
  const studentHash = await bcrypt.hash('Student@123', 12);

  const admin = await User.findOneAndUpdate(
    { email: 'admin@demo.com' },
    {
      name: 'MSR Administrator',
      email: 'admin@demo.com',
      passwordHash: adminHash,
      role: 'admin',
      status: 'active',
      bio: 'Lead Instructor & Portal Administrator at MSR Learning Portal.',
    },
    { upsert: true, returnDocument: 'after' }
  );

  const student = await User.findOneAndUpdate(
    { email: 'student@demo.com' },
    {
      name: 'Aarav Patel',
      email: 'student@demo.com',
      passwordHash: studentHash,
      role: 'student',
      status: 'active',
      college: 'MSR Institute of Technology',
      bio: 'Aspiring Full-Stack & AI Engineer.',
      skills: ['JavaScript', 'Python', 'React'],
      xp: 350,
      level: 3,
      leaderboardOptIn: true,
    },
    { upsert: true, returnDocument: 'after' }
  );

  await Streak.findOneAndUpdate(
    { student: student._id },
    {
      student: student._id,
      currentStreak: 4,
      longestStreak: 7,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      freezesAvailable: 2,
    },
    { upsert: true }
  );

  // 4. Courses, Modules, Lessons, Problems, Assignments
  const seededCourses = [];
  for (const item of COURSES_SEED) {
    let course = await Course.findOne({ slug: item.slug });
    if (!course) {
      course = await Course.create({
        title: item.title,
        slug: item.slug,
        shortDescription: item.shortDescription,
        description: item.description,
        thumbnail: item.thumbnail,
        price: item.price,
        discountPrice: item.discountPrice,
        duration: item.slug === 'full-stack-web-development-mern' ? '24 Weeks (6 Months)' : item.duration,
        level: item.level,
        category: item.category,
        tags: item.tags,
        roadmapSummary: item.slug === 'full-stack-web-development-mern'
          ? '6-Month / 24-Week / 144-Day Professional MERN Stack Curriculum: HTML5, CSS3, Tailwind, JS ES6+, React, Router, RHF, Zod, Zustand, RTK, Node.js, Express, MongoDB, Auth/RBAC, TypeScript, Next.js, Redis, Socket.io, Docker, CI/CD, AI & 3-Sprint Capstone.'
          : item.roadmapSummary,
        outcomes: item.outcomes,
        prerequisites: item.prerequisites,
        status: item.status,
        isFeatured: item.isFeatured,
      });

      const syncedMernWeeks =
        item.slug === 'full-stack-web-development-mern' ? loadSixMonthMernCurriculum() : [];

      let mod = null;
      let firstLesson = null;

      if (syncedMernWeeks.length > 0) {
        let globalOrder = 1;
        for (let wIdx = 0; wIdx < syncedMernWeeks.length; wIdx++) {
          const w = syncedMernWeeks[wIdx];
          const createdMod = await Module.create({
            course: course._id,
            title: w.title,
            description: w.description,
            order: wIdx + 1,
            weekNumber: w.weekNumber,
            estimatedHours: 15,
          });
          if (wIdx === 0) mod = createdMod;

          for (const l of w.lessons) {
            const createdLesson = await Lesson.create({
              course: course._id,
              module: createdMod._id,
              title: l.title,
              dayNumber: l.dayNumber,
              order: globalOrder++,
              topics: l.topics,
              contentMarkdown: l.contentMarkdown,
              tamilNotesMarkdown: l.tamilNotesMarkdown || '',
              keyTakeaways: l.keyTakeaways || [],
              practicePrograms: l.practicePrograms || [],
              pptUrl: l.pptUrl || '',
              pdfUrl: l.pdfUrl || '',
              estimatedMinutes: l.estimatedMinutes,
            });
            if (!firstLesson) firstLesson = createdLesson;
          }
        }
      } else {
        mod = await Module.create({
          course: course._id,
          title: item.moduleTitle,
          description: item.moduleDescription,
          order: 1,
          weekNumber: 1,
          estimatedHours: 6,
        });

        for (let i = 0; i < item.lessons.length; i++) {
          const l = item.lessons[i];
          const createdLesson = await Lesson.create({
            course: course._id,
            module: mod._id,
            title: l.title,
            dayNumber: l.dayNumber,
            order: i + 1,
            topics: l.topics,
            contentMarkdown: l.contentMarkdown,
            estimatedMinutes: l.estimatedMinutes,
          });
          if (i === 0) firstLesson = createdLesson;
        }

        // Add Module 2 (Week 2) with 3 more rich lessons for a fuller interactive roadmap
        const mod2 = await Module.create({
          course: course._id,
          title: `Module 2: Production Patterns & System Architecture`,
          description: 'Error handling, performance, testing, and real-world deployment patterns.',
          order: 2,
          weekNumber: 2,
          estimatedHours: 8,
        });

        const mod2Lessons = [
          {
            dayNumber: 4,
            title: 'Error Handling, Logging & Input Validation',
            topics: ['Boundary Validation', 'Structured Errors', 'Edge Cases'],
            estimatedMinutes: 40,
            contentMarkdown: `# Day 4: Production Error Handling\n\nNever trust external inputs. Validate early and fail loudly with clear messages.\n\n| Layer | Responsibility |\n| :--- | :--- |\n| Schema | Type & length constraints |\n| Controller | Business rule checks |\n| Global Handler | Consistent JSON response |`,
          },
          {
            dayNumber: 5,
            title: 'Testing, Debugging & Performance Tuning',
            topics: ['Unit Assertions', 'Profiling', 'Caching Basics'],
            estimatedMinutes: 45,
            contentMarkdown: `# Day 5: Testing & Performance\n\nWrite automated assertions for every critical path so refactors never introduce silent regressions.`,
          },
          {
            dayNumber: 6,
            title: 'Deployment, CI/CD & Capstone Prep',
            topics: ['Environment Variables', 'Healthchecks', 'Capstone Checklist'],
            estimatedMinutes: 50,
            contentMarkdown: `# Day 6: Production Deployment\n\nKeep secrets in \`.env\`, expose a \`/health\` endpoint, and verify build artifacts before shipping.`,
          },
        ];

        for (let j = 0; j < mod2Lessons.length; j++) {
          const l2 = mod2Lessons[j];
          await Lesson.create({
            course: course._id,
            module: mod2._id,
            title: l2.title,
            dayNumber: l2.dayNumber,
            order: item.lessons.length + j + 1,
            topics: l2.topics,
            contentMarkdown: l2.contentMarkdown,
            estimatedMinutes: l2.estimatedMinutes,
          });
        }
      }

      for (let i = 0; i < item.problems.length; i++) {
        const p = item.problems[i];
        await Problem.create({
          course: course._id,
          module: mod._id,
          lesson: firstLesson?._id || null,
          title: p.title,
          type: p.type || 'coding',
          difficulty: p.difficulty,
          tags: p.tags,
          description: p.description,
          examples: p.examples || [],
          constraints: p.constraints || [],
          hints: p.hints || [],
          starterCode: p.starterCode || {},
          testCases: p.testCases || [],
          options: p.options || [],
          correctOptionIndex: p.correctOptionIndex ?? null,
          expectedKeywords: p.expectedKeywords || [],
          solutionExplanation: p.solutionExplanation || '',
          order: i + 1,
        });
      }

      await Assignment.create({
        course: course._id,
        module: mod._id,
        title: item.assignmentTitle,
        description: item.assignmentDescription,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        maxMarks: 100,
        allowResubmission: true,
        milestoneStage: 'homework',
        rubric: [
          { criterion: 'Code Quality & Architecture', maxPoints: 40 },
          { criterion: 'Functionality & Edge Cases', maxPoints: 40 },
          { criterion: 'Documentation & README', maxPoints: 20 },
        ],
      });

      // Seed Final Project 3-stage workflow for each course
      await Assignment.create([
        {
          course: course._id,
          title: `${item.title} — Final Project Proposal`,
          description: 'Submit your capstone problem statement, architecture diagram, and tech stack.',
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
          maxMarks: 20,
          isFinalProject: true,
          milestoneStage: 'proposal',
        },
        {
          course: course._id,
          title: `${item.title} — Final Project Milestone 1`,
          description: 'Submit core working backend/prototype repository link and progress notes.',
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          maxMarks: 30,
          isFinalProject: true,
          milestoneStage: 'milestone',
        },
        {
          course: course._id,
          title: `${item.title} — Final Capstone Submission`,
          description: 'Submit final GitHub repository, live deployed demo URL, and walkthrough PDF.',
          dueDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
          maxMarks: 100,
          isFinalProject: true,
          milestoneStage: 'final',
          rubric: [
            { criterion: 'System Design & Code Cleanliness', maxPoints: 35 },
            { criterion: 'Feature Completeness & Deployment', maxPoints: 45 },
            { criterion: 'Presentation & Documentation', maxPoints: 20 },
          ],
        },
      ]);

      if (item.slug === 'full-stack-web-development-mern') {
        for (const q of WEEK1_QUIZZES) {
          await Quiz.create({
            course: course._id,
            module: mod._id,
            title: q.title,
            guidance: q.guidance || 'Read each question carefully. Use the Hint button if stuck, then review explanations after submitting.',
            durationMinutes: q.durationMinutes,
            passingScorePercent: q.passingScorePercent,
            questions: q.questions,
          });
        }

        let probOrder = item.problems.length + 1;
        for (const wp of WEEK1_PROBLEMS) {
          await Problem.create({
            course: course._id,
            module: mod._id,
            lesson: firstLesson?._id || null,
            title: wp.title,
            type: wp.type,
            difficulty: wp.difficulty,
            tags: wp.tags,
            description: wp.description,
            hints: wp.hints,
            expectedKeywords: wp.expectedKeywords,
            solutionExplanation: wp.solutionExplanation,
            xpReward: wp.xpReward,
            order: probOrder++,
          });
        }

        for (const wa of WEEK1_ASSIGNMENTS) {
          await Assignment.create({
            course: course._id,
            module: mod._id,
            title: wa.title,
            description: wa.description,
            guidance: wa.guidance || '',
            hints: wa.hints || [],
            solutionMarkdown: wa.solutionMarkdown || '',
            dueDate: new Date(Date.now() + wa.daysFromNow * 24 * 60 * 60 * 1000),
            maxMarks: wa.maxMarks,
            allowResubmission: true,
            isFinalProject: wa.isFinalProject,
            milestoneStage: wa.milestoneStage,
            rubric: wa.rubric,
            xpReward: wa.xpReward,
          });
        }
      }

      await Quiz.create({
        course: course._id,
        module: mod._id,
        title: `${item.moduleTitle} — Checkpoint Quiz`,
        durationMinutes: 10,
        passingScorePercent: 60,
        questions: [
          {
            question: `Which practice best reinforces mastery in ${item.title}?`,
            options: [
              'Reading passively without coding',
              'Daily hands-on implementation and testing edge cases',
              'Skipping error handling',
              'Copying solutions without understanding',
            ],
            correctIndex: 1,
            explanation: 'Active implementation and edge-case testing build durable engineering skill.',
          },
          {
            question: 'Why should you validate inputs at system boundaries?',
            options: [
              'To slow down the API',
              'To prevent malformed data, crashes, and injection vulnerabilities',
              'To avoid writing tests',
              'To increase bundle size',
            ],
            correctIndex: 1,
            explanation: 'Boundary validation protects data integrity and application security.',
          },
        ],
      });
    }
    seededCourses.push(course);
  }

  // 5. Enroll student@demo.com in first 2 courses only (to enforce & test access control on remaining 6)
  for (const course of seededCourses.slice(0, 2)) {
    await Enrollment.findOneAndUpdate(
      { student: student._id, course: course._id },
      { student: student._id, course: course._id, status: 'active', enrolledBy: admin._id },
      { upsert: true }
    );
    await Progress.findOneAndUpdate(
      { student: student._id, course: course._id },
      { student: student._id, course: course._id, completionPercent: 0 },
      { upsert: true }
    );
  }

  // 6. Initial Announcement & Notification
  const existingAnnouncement = await Announcement.countDocuments();
  if (existingAnnouncement === 0) {
    await Announcement.create({
      title: 'Welcome to MSR Learning Portal!',
      content: 'Your technical learning journey starts today. Complete at least one lesson or problem daily to keep your streak alive.',
      targetAudience: 'all',
      pinned: true,
      createdBy: admin._id,
    });
  }

  const existingNotif = await Notification.countDocuments({ user: student._id });
  if (existingNotif === 0) {
    await Notification.create({
      user: student._id,
      title: 'Welcome to MSR Learning Portal',
      message: 'You are enrolled in Full Stack Web Development (MERN) and Python Programming.',
      type: 'system',
      link: '/student/dashboard',
    });
  }

  log(`Seeded ${seededCourses.length} courses, admin@demo.com, student@demo.com (enrolled in 2 courses).`);
}

// Allow running directly via `node seeders/seed.js`
const isDirectRun = process.argv[1]?.endsWith('seed.js');
if (isDirectRun) {
  connectDB()
    .then(() => seedDatabase({ silent: false }))
    .then(() => disconnectDB())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
