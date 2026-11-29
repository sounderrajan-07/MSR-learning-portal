# MASTER COURSE GUIDE
## Full Stack Web Development – MERN Stack

### 1. Course Overview
- **Course Name:** Full Stack Web Development – MERN Stack
- **Duration:** 6 Months / 24 Weeks / 144 Teaching Days (Mon–Sat) + 24 Sunday Assessments/Revision
- **Daily Class Format:** 2–3 Hours
  - 00–15 min: Prerequisite Revision & Warm-up
  - 15–55 min: Concept Explanation + Real-World Analogies + Syntax Breakdown
  - 55–105 min: Live Demonstrations (Beginner → Intermediate → Real-World)
  - 105–150 min: Guided Hands-On Practice (Easy, Medium, Challenge)
  - 150–165 min: Daily Recap, 5-Question Quiz & Homework Briefing
- **Target Level:** Absolute Beginner to Junior Full-Stack Developer

---

### 2. Master Folder Structure

```text
curriculum/
├── MASTER_COURSE_GUIDE.md          # Course architecture, rules & teaching format
├── CURRICULUM_ANALYSIS.md          # Syllabus analysis, gaps & recommendations
├── CURRICULUM_TRACKER.md           # 24-week, 144-day status tracker
├── PROJECT_TRACKER.md              # Mini, major & capstone project tracker
├── QUALITY_CHECKLIST.md            # Mandatory QA gate before marking lessons ready
├── PRODUCTION_WORKFLOW.md          # Stage 1–8 & month-by-month generation SOP
├── templates/                      # Standard templates for all deliverables
│   ├── DAILY_TRAINER_NOTES_TEMPLATE.md
│   ├── DAILY_STUDENT_NOTES_TEMPLATE.md
│   ├── DAILY_TEACHING_SCRIPT_TEMPLATE.md
│   ├── DAILY_SLIDES_TEMPLATE.md
│   ├── DAILY_EXERCISES_TEMPLATE.md
│   ├── DAILY_SOLUTIONS_TEMPLATE.md
│   ├── DAILY_HOMEWORK_TEMPLATE.md
│   ├── DAILY_QUIZ_TEMPLATE.md
│   ├── WEEKLY_ASSESSMENT_TEMPLATE.md
│   ├── MONTHLY_EXAM_TEMPLATE.md
│   ├── PROJECT_TEMPLATE.md
│   └── CAPSTONE_TEMPLATE.md
├── month-01/                       # Weeks 01–04 (Days 001–024)
│   ├── week-01/
│   │   ├── day-001/
│   │   │   ├── TRAINER_NOTES.md
│   │   │   ├── STUDENT_NOTES.md
│   │   │   ├── TEACHING_SCRIPT.md
│   │   │   ├── SLIDES.md
│   │   │   ├── EXERCISES.md
│   │   │   ├── SOLUTIONS.md
│   │   │   ├── HOMEWORK.md
│   │   │   ├── QUIZ.md
│   │   │   └── CODE/
│   │   │       ├── README.md
│   │   │       └── ...
│   │   ├── ... (day-002 to day-006)
│   │   └── WEEKLY_ASSESSMENT.md
│   ├── ... (week-02 to week-04)
│   ├── MONTHLY_EXAM.md
│   └── projects/
├── month-02/                       # Weeks 05–08 (Days 025–048)
├── month-03/                       # Weeks 09–12 (Days 049–072)
├── month-04/                       # Weeks 13–16 (Days 073–096)
├── month-05/                       # Weeks 17–20 (Days 097–120)
└── month-06/                       # Weeks 21–24 (Days 121–144) + Capstone
```

---

### 3. Non-Negotiable Teaching & Code Standards
1. **Zero Assumed Knowledge:** Define every technical term immediately on first use.
2. **Why Before How:** Explain the problem a tool/syntax solves before showing the syntax.
3. **Complete Runnable Code:** Never use `// ... rest of code` placeholders in student-facing or `CODE/` files. Include `README.md`, setup, run commands, and expected output.
4. **Security First:** Never hardcode secrets or API keys. Use `.env.example` placeholders and explain why.
5. **Separated Solutions:** Keep `EXERCISES.md` free of solutions; place full explanations and alternative approaches in `SOLUTIONS.md`.
6. **Verified Execution:** Only mark `Code Verification Status` as `CODE VERIFIED` after actually executing and checking the code.
