# PROGRESS TRACKING SYSTEM
## How Course Production Status Is Maintained

### 1. Primary Tracking Ledgers
- **Daily Lessons (144 Days):** `curriculum/CURRICULUM_TRACKER.md`
- **Projects & Capstone (21 Milestones):** `curriculum/PROJECT_TRACKER.md`

### 2. Status Lifecycle (Strict State Transitions)
1. `NOT STARTED` — Folder exists; no content generated yet.
2. `CONTENT GENERATED` — All 9 daily files (`TRAINER_NOTES.md` through `CODE/`) exist.
3. `REVIEW REQUIRED` — Drafted content awaiting `CONTENT_QUALITY_CHECKLIST.md` audit.
4. `CODE VERIFIED` — All snippets and `CODE/` files executed locally with zero errors.
5. `PRESENTATION VERIFIED` — `SLIDES.md` checked for slide count (18–22), speaker notes, and visual cues.
6. `APPROVED` — Passed all checklist items; ready for final sign-off.
7. `READY TO TEACH` — Complete, verified, and cleared for live classroom & student self-study.

### 3. Update Rules
- **After Every Batch:** Update the `Content`, `Code`, `Quiz`, `Homework`, `Slides`, `Project`, and `Updated` (`YYYY-MM-DD`) columns in `CURRICULUM_TRACKER.md`.
- **No Premature Completion:** Never mark a day `READY TO TEACH` if any of the 9 deliverables is missing or if `CODE/` has not been executed.
- **Weekly & Monthly Rollup:** Record completion of `WEEKLY_ASSESSMENT.md` and `MONTHLY_EXAM.md` in the respective month/week header or summary log.
