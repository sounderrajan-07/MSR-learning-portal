# Quiz — Day 56: Built-in Node Modules (fs, path, os) & CLI Args

**Q1.** Why prefer fs/promises over fs.readFileSync in a web server?
   A) Avoids blocking the Event Loop for other users
   B) Shorter name
   C) Works without disk
   D) Deletes files

**Q2.** Which module builds OS-independent file paths?
   A) os
   B) path
   C) url
   D) fs

**Q3.** Where do user CLI arguments start in process.argv?
   A) Index 0
   B) Index 1
   C) Index 2
   D) Index 3

**Q4.** Which built-in module gives free memory and CPU info?
   A) path
   B) os
   C) http
   D) crypto

**Q5.** How do you get __dirname in an ES module (.mjs / type: module)?
   A) Available automatically
   B) path.dirname(fileURLToPath(import.meta.url))
   C) process.dir
   D) fs.cwd()

---
## Answer Key
- **Q1:** A (Avoids blocking the Event Loop for other users)
- **Q2:** B (path)
- **Q3:** C (Index 2)
- **Q4:** B (os)
- **Q5:** B (path.dirname(fileURLToPath(import.meta.url)))
