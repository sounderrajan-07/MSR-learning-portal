import { prisma } from '../config/prisma.js';
import { loadSixMonthMernCurriculum } from './mernCurriculumSync.js';
import { MONTH1_WEEK34_DAYS } from './data/month1Week34.js';
import { MONTH2_DAYS } from './data/month2.js';
import { MONTH3_DAYS } from './data/month3.js';
import { MONTH4_DAYS } from './data/month4.js';
import { MONTH5_DAYS } from './data/month5.js';
import { MONTH6_DAYS } from './data/month6.js';

const ALL_AUTHORED = {
  ...MONTH1_WEEK34_DAYS,
  ...MONTH2_DAYS,
  ...MONTH3_DAYS,
  ...MONTH4_DAYS,
  ...MONTH5_DAYS,
  ...MONTH6_DAYS,
};

async function syncAll144() {
  const course = await prisma.course.findFirst({
    where: { slug: 'full-stack-web-development-mern' },
  });
  if (!course) {
    throw new Error('MERN course not found in database. Run seeders/seed.js first.');
  }

  const weeks = loadSixMonthMernCurriculum();
  const modules = await prisma.module.findMany({
    where: { course: course.id },
    orderBy: { order: 'asc' },
  });
  const modByOrder = new Map(modules.map((m) => [m.order, m]));

  let lessonsUpdated = 0;
  let quizzesUpserted = 0;

  for (const week of weeks) {
    const mod = modByOrder.get(week.weekNumber);
    if (!mod) continue;

    for (const lessonData of week.lessons) {
      const existing = await prisma.lesson.findFirst({
        where: { course: course.id, dayNumber: lessonData.dayNumber },
      });

      if (existing) {
        await prisma.lesson.update({
          where: { id: existing.id },
          data: {
            title: lessonData.title,
            topics: lessonData.topics,
            contentMarkdown: lessonData.contentMarkdown,
            tamilNotesMarkdown: lessonData.tamilNotesMarkdown,
            keyTakeaways: lessonData.keyTakeaways,
            practicePrograms: lessonData.practicePrograms,
            pptUrl: lessonData.pptUrl,
          },
        });
        lessonsUpdated++;
      } else {
        await prisma.lesson.create({
          data: {
            course: course.id,
            module: mod.id,
            dayNumber: lessonData.dayNumber,
            title: lessonData.title,
            topics: lessonData.topics,
            estimatedMinutes: lessonData.estimatedMinutes,
            contentMarkdown: lessonData.contentMarkdown,
            tamilNotesMarkdown: lessonData.tamilNotesMarkdown,
            keyTakeaways: lessonData.keyTakeaways,
            practicePrograms: lessonData.practicePrograms,
            pptUrl: lessonData.pptUrl,
          },
        });
        lessonsUpdated++;
      }
    }

    // Upsert Weekly Quiz for Weeks 3-24 from authored day quizzes
    if (week.weekNumber >= 3) {
      const startDay = (week.weekNumber - 1) * 6 + 1;
      const endDay = week.weekNumber * 6;
      const questions = [];
      for (let d = startDay; d <= endDay; d++) {
        const authored = ALL_AUTHORED[d];
        if (!authored?.quiz) continue;
        for (const q of authored.quiz.slice(0, 2)) {
          questions.push({
            questionText: `Day ${d}: ${q.q}`,
            options: q.opts,
            correctOptionIndex: q.a,
            explanation: `Reviewed in Month ${week.monthNumber} Week ${week.weekNumber} Day ${d}.`,
          });
        }
      }

      if (questions.length > 0) {
        const quizTitle = `Week ${week.weekNumber} Assessment Quiz (Days ${startDay}–${endDay})`;
        const existingQuiz = await prisma.quiz.findFirst({
          where: { course: course.id, module: mod.id },
        });
        if (existingQuiz) {
          await prisma.quiz.update({
            where: { id: existingQuiz.id },
            data: { title: quizTitle, questions, passingScorePercent: 60, durationMinutes: 20 },
          });
        } else {
          await prisma.quiz.create({
            data: {
              course: course.id,
              module: mod.id,
              title: quizTitle,
              questions,
              passingScorePercent: 60,
              durationMinutes: 20,
            },
          });
        }
        quizzesUpserted++;
      }
    }
  }

  const totalLessons = await prisma.lesson.count({ where: { course: course.id } });
  const totalQuizzes = await prisma.quiz.count({ where: { course: course.id } });
  console.log(JSON.stringify({ lessonsUpdated, quizzesUpserted, totalMernLessons: totalLessons, totalMernQuizzes: totalQuizzes }));
  await prisma.$disconnect();
}

syncAll144().catch((err) => {
  console.error(err);
  process.exit(1);
});
