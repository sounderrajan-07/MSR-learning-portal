# Day 87: File Uploads with Multer & Cloud Storage Concepts

**Schedule:** Month 4 • Week 15 • Day 87 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Accept multipart/form-data uploads in Express with Multer (diskStorage / memoryStorage), enforce file size and MIME/extension limits, and handle serverless /tmp or cloud object storage (S3/Cloudinary).

## 2. Key Takeaways
- Use FormData on the frontend and Multer middleware on the Express backend for file uploads.
- Always restrict fileFilter (allowed extensions/MIME types) and limits.fileSize.
- Sanitize uploaded filenames to prevent path traversal (../) attacks.
- Use Cloudinary or S3 for persistent production file storage instead of local serverless disk.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. File Uploads with Multer & Cloud Storage
- **Multipart Form:** React-இல் `new FormData()` அனுப்ப வேண்டும்; Express-இல் `upload.single('file')` (`multer`) அதைப் பிடிக்கும்.
- **பாதுகாப்பு:** Allowed extensions (`.pdf`, `.png`, `.jpg`), max fileSize (எ.கா. 15MB), safe filenames.
- **Serverless Note:** Vercel போன்ற read-only serverless-இல் local disk permanent அல்ல — Production-இல் **Cloudinary / AWS S3** பயன்படுத்த வேண்டும்.
