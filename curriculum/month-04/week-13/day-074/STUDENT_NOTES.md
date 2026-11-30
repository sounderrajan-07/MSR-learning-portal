# Day 74: Mongoose Connections, Schemas, Types & Validation

**Schedule:** Month 4 • Week 13 • Day 74 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Connect to MongoDB with Mongoose, define strict Schemas with types, required, unique, enum, min/max, default, and timestamps: true.

## 2. Key Takeaways
- Mongoose Schemas enforce structure, defaults, and validation at the ODM layer.
- Always enable { timestamps: true } to track createdAt and updatedAt automatically.
- Use enum constraints for fixed status/role values.
- Await DB connection before starting the HTTP server.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mongoose Schemas & Validation
- **Schema:** Document-இல் என்னென்ன fields இருக்க வேண்டும், அவற்றின் data types மற்றும் validation rules என்ன என்பதை வரையறுக்கும்.
- **Options:** `required: true`, `unique: true`, `trim: true`, `enum: ['student', 'admin']`, `{ timestamps: true }` (தானாக `createdAt`, `updatedAt` சேர்க்கும்).
