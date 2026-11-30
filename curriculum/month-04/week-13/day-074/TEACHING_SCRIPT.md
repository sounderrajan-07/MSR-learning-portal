# Teaching Script — Day 74: Mongoose Connections, Schemas, Types & Validation

## Opening Hook (5 min)
"Today on Day 74, we master **Mongoose Connections, Schemas, Types & Validation** — Connect to MongoDB with Mongoose, define strict Schemas with types, required, unique, enum, min/max, default, and timestamps: true."

## Concept Walkthrough
- Mongoose Schemas enforce structure, defaults, and validation at the ODM layer.
- Always enable { timestamps: true } to track createdAt and updatedAt automatically.
- Use enum constraints for fixed status/role values.
- Await DB connection before starting the HTTP server.

## Live Coding Walkthrough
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
