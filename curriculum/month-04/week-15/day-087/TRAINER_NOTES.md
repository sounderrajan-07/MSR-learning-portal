# Trainer Notes — Day 87: File Uploads with Multer & Cloud Storage Concepts

**Schedule:** Month 4 • Week 15 • Day 87 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Accept multipart/form-data uploads in Express with Multer (diskStorage / memoryStorage), enforce file size and MIME/extension limits, and handle serverless /tmp or cloud object storage (S3/Cloudinary).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use FormData on the frontend and Multer middleware on the Express backend for file uploads.
- Always restrict fileFilter (allowed extensions/MIME types) and limits.fileSize.
- Sanitize uploaded filenames to prevent path traversal (../) attacks.
- Use Cloudinary or S3 for persistent production file storage instead of local serverless disk.

## Live Demo Code
### Program 1: Safe Filename Sanitizer
```javascript
const safeFilename = (name) => `${Date.now()}_${name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
console.log(safeFilename('../../my resume (final).pdf'));
```
- **Expected Output:** `Timestamped sanitized filename with no path traversal characters.`
- **Explanation:** Prevents directory traversal and spaces in uploaded filenames.

### Program 2: Frontend FormData Upload Helper
```javascript
const fd = new FormData();
fd.append('title', 'Assignment 1');
// fd.append('file', fileInput.files[0]);
console.log('FormData keys:', [...fd.keys()]);
```
- **Expected Output:** `FormData keys: ['title']`
- **Explanation:** Prepares multipart payload without manually setting boundary headers.
