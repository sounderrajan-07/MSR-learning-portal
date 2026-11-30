### Story: Course Enrollment
- **As a** Student, **I want** to enroll in a course, **so that** I can access daily lessons.
- **Acceptance Criteria:**
  1. Authenticated POST /enrollments returns 201.
  2. Duplicate enrollment is idempotent or prevented.
  3. Dashboard shows newly enrolled course immediately.
