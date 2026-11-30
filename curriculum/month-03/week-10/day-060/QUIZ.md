# Quiz — Day 60: Mini Project Lab: Node.js File/Task CLI Tool

**Q1.** How should a CLI handle tasks.json not existing on first run?
   A) Crash immediately
   B) Catch ENOENT and start with []
   C) Delete project
   D) Use localStorage

**Q2.** Which array destructuring extracts command and args from argv?
   A) const [cmd, ...args] = process.argv.slice(2)
   B) const {cmd} = process.argv
   C) process.argv[0]
   D) fs.argv

**Q3.** Which exit code signals an error in a CLI?
   A) 0
   B) 1 (non-zero)
   C) 200
   D) 404

**Q4.** Why format JSON with JSON.stringify(data, null, 2)?
   A) Makes tasks.json human-readable
   B) Compresses bytes
   C) Encrypts file
   D) Faster parse

**Q5.** Which Node module writes tasks to disk asynchronously?
   A) fs/promises
   B) os
   C) http
   D) events

---
## Answer Key
- **Q1:** B (Catch ENOENT and start with [])
- **Q2:** A (const [cmd, ...args] = process.argv.slice(2))
- **Q3:** B (1 (non-zero))
- **Q4:** A (Makes tasks.json human-readable)
- **Q5:** A (fs/promises)
