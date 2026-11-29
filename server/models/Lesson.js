import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true, index: true },
    title: { type: String, required: true, trim: true },
    dayNumber: { type: Number, required: true, default: 1 },
    order: { type: Number, required: true, default: 1 },
    topics: [{ type: String }],
    contentMarkdown: { type: String, required: true },
    tamilNotesMarkdown: { type: String, default: '' },
    keyTakeaways: [{ type: String }],
    practicePrograms: [
      {
        title: { type: String, default: '' },
        language: { type: String, default: 'html' },
        code: { type: String, default: '' },
        expectedOutput: { type: String, default: '' },
        explanation: { type: String, default: '' },
      },
    ],
    pptUrl: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    estimatedMinutes: { type: Number, default: 30 },
    xpReward: { type: Number, default: 25 },
    attachments: [
      {
        name: String,
        url: String,
      },
    ],
  },
  { timestamps: true }
);

lessonSchema.index({ course: 1, dayNumber: 1, order: 1 });
lessonSchema.index({ title: 'text', contentMarkdown: 'text' });

export const Lesson = mongoose.model('Lesson', lessonSchema);
