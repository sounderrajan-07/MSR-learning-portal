import { Assignment, AssignmentSubmission, Enrollment, Notification, Streak } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function getTodayIST() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export const getMyAssignments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({
    student: req.user._id,
    status: { $in: ['active', 'completed'] },
  }).lean();

  const courseIds = enrollments.map((e) => e.course);

  const [assignments, submissions] = await Promise.all([
    Assignment.find({ course: { $in: courseIds } })
      .populate('course', 'title')
      .sort({ dueDate: 1 })
      .lean(),
    AssignmentSubmission.find({ student: req.user._id }).lean(),
  ]);

  const subMap = new Map(submissions.map((s) => [String(s.assignment), s]));

  const items = assignments.map((a) => ({
    ...a,
    submission: subMap.get(String(a._id)) || null,
  }));

  res.status(200).json(new ApiResponse(200, { assignments: items }, 'Assignments fetched'));
});

export const submitAssignment = asyncHandler(async (req, res) => {
  const { courseId, assignmentId } = req.params;
  const { githubUrl = '', liveDemoUrl = '', textAnswer = '', description = '' } = req.body;

  const assignment = await Assignment.findOne({ _id: assignmentId, course: courseId }).lean();
  if (!assignment) throw new ApiError(404, 'Assignment not found');

  const existing = await AssignmentSubmission.findOne({
    assignment: assignmentId,
    student: req.user._id,
  });

  const now = new Date();
  const isLate = now > new Date(assignment.dueDate);

  if (existing && existing.status === 'graded') {
    throw new ApiError(400, 'This assignment has already been graded.');
  }

  if (existing && !assignment.allowResubmission) {
    throw new ApiError(400, 'Resubmission is not allowed for this assignment.');
  }

  const fileUrl = req.file ? `/uploads/${req.file.filename}` : existing?.fileUrl || '';
  const fileName = req.file ? req.file.originalname : existing?.fileName || '';

  if (!fileUrl && !githubUrl.trim() && !liveDemoUrl.trim() && !textAnswer.trim()) {
    throw new ApiError(400, 'Provide a file, GitHub link, live demo link, or text answer.');
  }

  const payload = {
    assignment: assignmentId,
    course: courseId,
    student: req.user._id,
    fileUrl,
    fileName,
    githubUrl: githubUrl.trim(),
    liveDemoUrl: liveDemoUrl.trim(),
    textAnswer: textAnswer.trim(),
    description: description.trim(),
    status: isLate ? 'late' : 'submitted',
    isLate,
  };

  const submission = await AssignmentSubmission.findOneAndUpdate(
    { assignment: assignmentId, student: req.user._id },
    payload,
    { upsert: true, returnDocument: 'after' }
  );

  // Update daily streak on assignment submission
  const today = getTodayIST();
  const streak = await Streak.findOne({ student: req.user._id });
  if (streak && streak.lastActiveDate !== today) {
    streak.currentStreak += 1;
    streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
    streak.lastActiveDate = today;
    streak.activityHistory.push({ date: today, count: 1, minutesStudied: 30 });
    await streak.save();
  }

  res.status(200).json(new ApiResponse(200, { submission }, 'Assignment submitted successfully'));
});

export const gradeAssignmentSubmission = asyncHandler(async (req, res) => {
  const { submissionId } = req.params;
  const { marks, feedback = '', rubricScores = [], status = 'graded' } = req.body;

  const submission = await AssignmentSubmission.findById(submissionId).populate('assignment', 'title maxMarks');
  if (!submission) throw new ApiError(404, 'Submission not found');

  submission.marks = marks !== undefined ? Number(marks) : submission.marks;
  submission.feedback = feedback;
  submission.rubricScores = rubricScores;
  submission.status = status === 'resubmission_requested' ? 'resubmission_requested' : 'graded';
  submission.gradedBy = req.user._id;
  submission.gradedAt = new Date();
  await submission.save();

  await Notification.create({
    user: submission.student,
    title: `Assignment Graded: ${submission.assignment?.title}`,
    message:
      submission.status === 'resubmission_requested'
        ? `Resubmission requested. Feedback: ${feedback}`
        : `You scored ${submission.marks}/${submission.assignment?.maxMarks || 100}. ${feedback}`,
    type: 'grading',
    link: '/student/assignments',
  });

  res.status(200).json(new ApiResponse(200, { submission }, 'Submission graded'));
});
