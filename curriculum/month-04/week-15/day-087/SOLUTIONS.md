# Solutions — Day 87: File Uploads with Multer & Cloud Storage Concepts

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
