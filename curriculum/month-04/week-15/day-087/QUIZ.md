# Quiz — Day 87: File Uploads with Multer & Cloud Storage Concepts

**Q1.** Which Express middleware parses multipart/form-data file uploads?
   A) cors
   B) multer
   C) helmet
   D) cookie-parser

**Q2.** Why sanitize req.file.originalname before saving to disk?
   A) Prevents path traversal (../) and special character bugs
   B) Compresses PNG
   C) Required by React
   D) Adds auth

**Q3.** Why should production Vercel apps store uploads in S3/Cloudinary rather than local disk?
   A) Serverless filesystems are ephemeral and read-only outside /tmp
   B) S3 is free always
   C) Browsers require S3
   D) Multer forbids disk

**Q4.** Should you manually set Content-Type: multipart/form-data with Axios FormData?
   A) No, let browser/Axios set it with the boundary automatically
   B) Yes, without boundary
   C) Set text/plain
   D) Set application/json

**Q5.** Which Multer option caps upload size (e.g. 5MB)?
   A) maxBytes
   B) limits: { fileSize: 5 * 1024 * 1024 }
   C) sizeCap
   D) filterSize

---
## Answer Key
- **Q1:** B (multer)
- **Q2:** A (Prevents path traversal (../) and special character bugs)
- **Q3:** A (Serverless filesystems are ephemeral and read-only outside /tmp)
- **Q4:** A (No, let browser/Axios set it with the boundary automatically)
- **Q5:** B (limits: { fileSize: 5 * 1024 * 1024 })
