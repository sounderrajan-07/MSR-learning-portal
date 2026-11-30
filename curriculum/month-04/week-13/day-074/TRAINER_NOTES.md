# Trainer Notes — Day 74: Mongoose Connections, Schemas, Types & Validation

**Schedule:** Month 4 • Week 13 • Day 74 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Connect to MongoDB with Mongoose, define strict Schemas with types, required, unique, enum, min/max, default, and timestamps: true.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Mongoose Schemas enforce structure, defaults, and validation at the ODM layer.
- Always enable { timestamps: true } to track createdAt and updatedAt automatically.
- Use enum constraints for fixed status/role values.
- Await DB connection before starting the HTTP server.

## Live Demo Code
### Program 1: User Mongoose Schema Definition
```javascript
import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  role: { type: String, enum: ['student', 'mentor', 'admin'], default: 'student' },
}, { timestamps: true });
console.log('Schema paths:', Object.keys(userSchema.paths));
```
- **Expected Output:** `Logs name, email, role, createdAt, updatedAt, _id, __v.`
- **Explanation:** Production-grade schema with enum, trim, lowercase, and timestamps.

### Program 2: Connection Helper with Error Handling
```javascript
async function connectMongo(uri) {
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);
}
console.log(typeof connectMongo);
```
- **Expected Output:** `function`
- **Explanation:** Guards missing URI before calling mongoose.connect.
