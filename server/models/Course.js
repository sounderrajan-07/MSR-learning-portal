import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, default: '' },
    description: { type: String, required: true },
    thumbnail: { type: String, default: '' },
    price: { type: Number, required: true, min: 0, default: 0 },
    discountPrice: { type: Number, min: 0, default: null },
    duration: { type: String, required: true },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Beginner to Intermediate', 'Beginner to Advanced'],
      default: 'Beginner',
    },
    category: { type: String, default: 'Software Engineering' },
    tags: [{ type: String, trim: true }],
    roadmapSummary: [{ type: String }],
    outcomes: [{ type: String }],
    prerequisites: [{ type: String }],
    instructorName: { type: String, default: 'MSR Faculty' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    isFeatured: { type: Boolean, default: false },
    ratingAverage: { type: Number, default: 4.8, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

courseSchema.index({ status: 1, createdAt: -1 });

export const Course = mongoose.model('Course', courseSchema);
