import { Problem, Submission, Progress, Setting, User, Streak, Quiz, QuizAttempt } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { executeCode } from '../services/codeRunner.service.js';

function getTodayIST() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export const runPlaygroundCode = asyncHandler(async (req, res) => {
  const { language, code, stdin = '' } = req.body;
  if (!language || !code) {
    throw new ApiError(400, 'Language and code are required');
  }
  const result = await executeCode({ language, code, stdin });
  res.status(200).json(new ApiResponse(200, result, 'Code executed'));
});

export const getCourseProblems = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const [problems, submissions] = await Promise.all([
    Problem.find({ course: courseId }).sort({ order: 1 }).lean(),
    Submission.find({ student: req.user._id, course: courseId }).sort({ createdAt: -1 }).lean(),
  ]);

  const statusMap = new Map();
  for (const s of submissions) {
    const key = String(s.problem);
    if (!statusMap.has(key) || s.status === 'accepted') {
      statusMap.set(key, s.status === 'accepted' ? 'solved' : 'attempted');
    }
  }

  const enriched = problems.map((p) => ({
    _id: p._id,
    title: p.title,
    type: p.type,
    difficulty: p.difficulty,
    tags: p.tags,
    xpReward: p.xpReward,
    status: statusMap.get(String(p._id)) || 'unsolved',
  }));

  res.status(200).json(new ApiResponse(200, { problems: enriched }, 'Problems fetched'));
});

export const getProblemDetail = asyncHandler(async (req, res) => {
  const { courseId, problemId } = req.params;
  const [problem, submissions, settings] = await Promise.all([
    Problem.findOne({ _id: problemId, course: courseId }).lean(),
    Submission.find({ student: req.user._id, problem: problemId }).sort({ createdAt: -1 }).limit(10).lean(),
    Setting.findOne({ key: 'platform' }).lean(),
  ]);

  if (!problem) throw new ApiError(404, 'Problem not found');

  const hasAttempted = submissions.length > 0;
  const lockSolution = settings?.lockSolutionUntilAttempt ?? true;
  const canViewSolution = !lockSolution || hasAttempted || req.user.role === 'admin';

  // Hide hidden test cases and solution if locked
  const visibleTestCases = (problem.testCases || []).filter((t) => !t.isHidden);
  const safeProblem = {
    ...problem,
    testCases: visibleTestCases,
    correctOptionIndex: undefined,
    expectedKeywords: undefined,
    solutionExplanation: canViewSolution ? problem.solutionExplanation : null,
    solutionCode: canViewSolution ? problem.solutionCode : null,
    solutionLocked: !canViewSolution,
  };

  res.status(200).json(new ApiResponse(200, { problem: safeProblem, submissions }, 'Problem fetched'));
});

export const submitProblem = asyncHandler(async (req, res) => {
  const { courseId, problemId } = req.params;
  const { language = 'javascript', code = '', selectedOptionIndex = null, shortAnswerText = '' } = req.body;

  const problem = await Problem.findOne({ _id: problemId, course: courseId }).lean();
  if (!problem) throw new ApiError(404, 'Problem not found');

  let status = 'attempted';
  let passedTestCases = 0;
  let totalTestCases = 0;
  let executionTimeMs = 0;
  let stdout = '';
  let stderr = '';

  if (problem.type === 'mcq') {
    totalTestCases = 1;
    if (Number(selectedOptionIndex) === problem.correctOptionIndex) {
      status = 'accepted';
      passedTestCases = 1;
      stdout = 'Correct answer!';
    } else {
      status = 'wrong_answer';
      stdout = 'Incorrect option selected.';
    }
  } else if (problem.type === 'short_answer') {
    totalTestCases = 1;
    const lower = String(shortAnswerText).toLowerCase();
    const keywords = problem.expectedKeywords || [];
    const matched = keywords.filter((kw) => lower.includes(kw.toLowerCase()));
    if (keywords.length === 0 || matched.length >= Math.ceil(keywords.length / 2)) {
      status = 'accepted';
      passedTestCases = 1;
      stdout = `Accepted (${matched.length}/${keywords.length} key concepts matched).`;
    } else {
      status = 'wrong_answer';
      stdout = `Needs more detail (${matched.length}/${keywords.length} key concepts matched).`;
    }
  } else {
    // Coding problem: run against visible & hidden test cases
    const cases = problem.testCases || [];
    totalTestCases = cases.length || 1;

    if (cases.length === 0) {
      const run = await executeCode({ language, code });
      stdout = run.stdout;
      stderr = run.stderr;
      executionTimeMs = run.executionTimeMs;
      status = run.stderr ? 'runtime_error' : 'accepted';
      passedTestCases = run.stderr ? 0 : 1;
    } else {
      for (const tc of cases) {
        const run = await executeCode({ language, code, stdin: tc.input });
        executionTimeMs += run.executionTimeMs;
        if (run.stderr) {
          stderr = run.stderr;
          status = 'runtime_error';
          break;
        }
        if (run.stdout.trim() === tc.expectedOutput.trim()) {
          passedTestCases += 1;
        }
        stdout = run.stdout;
      }
      if (status !== 'runtime_error') {
        status = passedTestCases === totalTestCases ? 'accepted' : 'wrong_answer';
      }
    }
  }

  const submission = await Submission.create({
    student: req.user._id,
    course: courseId,
    problem: problemId,
    language,
    code,
    selectedOptionIndex,
    shortAnswerText,
    status,
    passedTestCases,
    totalTestCases,
    executionTimeMs,
    stdout,
    stderr,
  });

  let xpAwarded = 0;
  if (status === 'accepted') {
    const progress = await Progress.findOneAndUpdate(
      { student: req.user._id, course: courseId },
      { $setOnInsert: { student: req.user._id, course: courseId } },
      { upsert: true, returnDocument: 'after' }
    );
    const alreadySolved = progress.solvedProblems.some((id) => String(id) === problemId);
    if (!alreadySolved) {
      progress.solvedProblems.push(problem._id);
      await progress.save();
      xpAwarded = problem.xpReward || 50;
      const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        { $inc: { xp: xpAwarded } },
        { returnDocument: 'after' }
      );
      if (updatedUser) {
        updatedUser.level = Math.floor(updatedUser.xp / 200) + 1;
        await updatedUser.save();
      }
      const today = getTodayIST();
      const streak = await Streak.findOne({ student: req.user._id });
      if (streak && streak.lastActiveDate !== today) {
        streak.currentStreak += 1;
        streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
        streak.lastActiveDate = today;
        streak.activityHistory.push({ date: today, count: 1, minutesStudied: 20 });
        await streak.save();
      }
    }
  }

  res.status(200).json(new ApiResponse(200, { submission, xpAwarded }, 'Submission evaluated'));
});

export const getCourseQuizzes = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const [quizzes, attempts] = await Promise.all([
    Quiz.find({ course: courseId }).populate('module', 'title').lean(),
    QuizAttempt.find({ course: courseId, student: req.user._id }).sort({ createdAt: -1 }).lean(),
  ]);
  res.status(200).json(new ApiResponse(200, { quizzes, attempts }, 'Quizzes fetched'));
});

export const submitQuiz = asyncHandler(async (req, res) => {
  const { courseId, quizId } = req.params;
  const { answers = [] } = req.body;
  const quiz = await Quiz.findOne({ _id: quizId, course: courseId }).lean();
  if (!quiz) throw new ApiError(404, 'Quiz not found');

  let score = 0;
  quiz.questions.forEach((q, idx) => {
    if (Number(answers[idx]) === q.correctIndex) score += 1;
  });

  const totalQuestions = quiz.questions.length || 1;
  const percent = Math.round((score / totalQuestions) * 100);
  const passed = percent >= (quiz.passingScorePercent || 60);

  const attempt = await QuizAttempt.create({
    quiz: quiz._id,
    course: courseId,
    student: req.user._id,
    answers,
    score,
    totalQuestions,
    percent,
    passed,
  });

  res.status(200).json(new ApiResponse(200, { attempt }, 'Quiz submitted'));
});
