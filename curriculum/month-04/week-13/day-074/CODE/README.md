# Day 74 Code Demos — Mongoose Connections, Schemas, Types & Validation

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
