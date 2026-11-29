import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { enrichLesson } from './lessonEnricher.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Parses curriculum/CURRICULUM_TRACKER.md and reads any generated STUDENT_NOTES.md
 * plus Tamil notes, Key Takeaways, Practice Programs, and PPT/PDF links
 * to build the complete 24-week / 144-day curriculum directly in the web portal.
 */
export function loadSixMonthMernCurriculum() {
  const curriculumRoot = path.resolve(__dirname, '../../curriculum');
  const trackerPath = path.join(curriculumRoot, 'CURRICULUM_TRACKER.md');

  if (!fs.existsSync(trackerPath)) {
    return [];
  }

  const raw = fs.readFileSync(trackerPath, 'utf8');
  const lines = raw.split(/\r?\n/);

  const weeks = [];
  let currentMonth = 1;
  let currentWeek = null;

  for (const line of lines) {
    const monthMatch = line.match(/^## MONTH (\d+):/);
    if (monthMatch) {
      currentMonth = Number(monthMatch[1]);
      continue;
    }

    const weekMatch = line.match(/^### Week (\d+):\s*(.+)$/);
    if (weekMatch) {
      const weekNumber = Number(weekMatch[1]);
      currentWeek = {
        monthNumber: currentMonth,
        weekNumber,
        title: `Week ${weekNumber}: ${weekMatch[2].trim()}`,
        description: `Month ${currentMonth} • Week ${weekNumber} — ${weekMatch[2].trim()}`,
        lessons: [],
      };
      weeks.push(currentWeek);
      continue;
    }

    const dayMatch = line.match(/^\|\s*D(\d{3})\s*\|\s*([^|]+?)\s*\|/);
    if (dayMatch && currentWeek) {
      const dayNumber = Number(dayMatch[1]);
      const title = dayMatch[2].trim();
      const mPad = String(currentWeek.monthNumber).padStart(2, '0');
      const wPad = String(currentWeek.weekNumber).padStart(2, '0');
      const dPad = String(dayNumber).padStart(3, '0');

      const dayDir = path.join(curriculumRoot, `month-${mPad}`, `week-${wPad}`, `day-${dPad}`);
      const trainerNotesPath = path.join(dayDir, 'TRAINER_NOTES.md');
      const studentNotesPath = path.join(dayDir, 'STUDENT_NOTES.md');

      let contentMarkdown = '';
      if (fs.existsSync(trainerNotesPath)) {
        contentMarkdown = fs.readFileSync(trainerNotesPath, 'utf8');
      } else if (fs.existsSync(studentNotesPath)) {
        contentMarkdown = fs.readFileSync(studentNotesPath, 'utf8');
      } else {
        contentMarkdown = [
          `# Day ${dayNumber}: ${title}`,
          '',
          `**Schedule:** Month ${currentWeek.monthNumber} • Week ${currentWeek.weekNumber} • Day ${dayNumber} | **Duration:** 2.5 – 3 Hours`,
          '',
          `## 1. Why This Topic Matters`,
          `**${title}** is a core building block of **${currentWeek.title}** in the 6-Month MERN Stack Program. Mastering it prepares you for real-world full-stack development, debugging, and production deployments.`,
          '',
          `## 2. Learning Objectives`,
          `- Understand the core problem **${title}** solves and when to apply it in real projects.`,
          `- Write clean, modern, maintainable code following industry best practices.`,
          `- Debug common errors using Chrome DevTools, terminal logs, or API status codes.`,
          '',
          `## 3. Classroom Flow (2.5 – 3 Hours)`,
          `1. **Prerequisite Revision (15 min):** Quick recap of prior day concepts.`,
          `2. **Deep Concept & Real-World Analogy (40 min):** Beginner-friendly theory, internal working, and syntax breakdown.`,
          `3. **3 Progressive Live Demos (50 min):** Beginner → Intermediate → Real-World examples with debugging.`,
          `4. **Guided Hands-On Practice (45 min):** Easy, Medium, and Challenge exercises.`,
          `5. **Daily Recap, 5-Question Quiz & Homework (15 min).**`,
          '',
          `## 4. Common Mistakes & Best Practices`,
          `- **Mistake:** Copy-pasting code without understanding data flow or error handling.`,
          `- **Best Practice:** Test edge cases early, keep secrets in \`.env\`, and commit clean snapshots to Git.`,
        ].join('\n');
      }

      const enriched = enrichLesson(dayNumber, currentWeek.monthNumber, currentWeek.weekNumber, title);

      currentWeek.lessons.push({
        dayNumber,
        title,
        topics: [
          `Month ${currentWeek.monthNumber}`,
          `Week ${currentWeek.weekNumber}`,
          title.split(':')[0].split(',')[0].trim(),
        ],
        estimatedMinutes: 150,
        contentMarkdown,
        tamilNotesMarkdown: enriched.tamilNotesMarkdown,
        keyTakeaways: enriched.keyTakeaways,
        practicePrograms: enriched.practicePrograms,
        pptUrl: enriched.pptUrl,
      });
    }
  }

  return weeks;
}
