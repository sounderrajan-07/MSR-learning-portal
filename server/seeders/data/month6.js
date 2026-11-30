export const MONTH6_DAYS = {
  121: {
    title: 'Capstone Track Selection, SRS & Wireframe Planning',
    language: 'markdown',
    overview: 'Kick off P20 Capstone: select a real-world SaaS/marketplace/LMS track, write a Software Requirements Specification (SRS) with user stories & acceptance criteria, and sketch key UI wireframes.',
    tamilNotesMarkdown: `### 1. Capstone Sprint 1 (P20): SRS & Wireframes
- **Track Selection:** LMS / Job Portal / SaaS Project Tracker / Telehealth Booking போன்ற முழுமையான product-ஐத் தேர்வு செய்யுங்கள்.
- **SRS & User Stories:** "As a [Role], I want [Feature], so that [Benefit]" + Acceptance Criteria + Non-functional requirements (Auth, Speed, Mobile).`,
    keyTakeaways: [
      'Define clear MVP scope (Must-Have vs Nice-to-Have) before writing code.',
      'Write concrete User Stories with testable Acceptance Criteria.',
      'Sketch low-fidelity wireframes for Landing, Auth, Dashboard, and Core CRUD screens.',
      'Identify all user roles (e.g. Student/Customer, Mentor/Seller, Admin) upfront.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: User Story & Acceptance Criteria Template',
        language: 'markdown',
        code: `### Story: Course Enrollment\n- **As a** Student, **I want** to enroll in a course, **so that** I can access daily lessons.\n- **Acceptance Criteria:**\n  1. Authenticated POST /enrollments returns 201.\n  2. Duplicate enrollment is idempotent or prevented.\n  3. Dashboard shows newly enrolled course immediately.`,
        expectedOutput: 'Clear, testable feature specification.',
        explanation: 'Bridges product requirements and backend/frontend tasks.',
      },
      {
        title: 'Program 2: MVP Scope Matrix',
        language: 'javascript',
        code: `const mvp = { mustHave: ['Auth+RBAC', 'Core CRUD', 'Search/Filter', 'Deploy'], niceToHave: ['Dark mode', 'CSV export'] };\nconsole.log('MVP Core Count:', mvp.mustHave.length);`,
        expectedOutput: 'MVP Core Count: 4',
        explanation: 'Prevents scope creep during 3-week capstone sprints.',
      },
    ],
    quiz: [
      { q: 'Why define MVP scope before coding a Capstone project?', opts: ['Prevents scope creep and ensures core features ship on time', 'Avoids Git', 'Skips database', 'Removes CSS'], a: 0 },
      { q: 'What are Acceptance Criteria?', opts: ['Test conditions a feature must satisfy to be marked Done', 'CSS colors', 'Database passwords', 'NPM scripts'], a: 0 },
      { q: 'What should wireframes focus on first?', opts: ['Layout hierarchy and user flow rather than pixel colors', 'Font families only', 'Animations', 'Dockerfiles'], a: 0 },
      { q: 'Which roles should be mapped during SRS planning?', opts: ['Every user persona and their RBAC permissions', 'Only Admin', 'Only Guest', 'None'], a: 0 },
      { q: 'What format follows "As a [role], I want [action], so that [value]"?', opts: ['User Story', 'SQL Query', 'JWT', 'Dockerfile'], a: 0 },
    ],
  },
  122: {
    title: 'Database Schema Design (5+ Entities) & API Contract',
    language: 'javascript',
    overview: 'Architect a normalized 5+ entity database schema with relationships, unique constraints, and indexes, alongside a complete REST API endpoint contract.',
    tamilNotesMarkdown: `### 1. Capstone DB Schema & API Contract
- **5+ Entities:** எ.கா. \`User\`, \`Workspace/Course\`, \`Item/Task\`, \`Comment/Review\`, \`ActivityLog/Notification\`.
- **API Contract:** ஒவ்வொரு endpoint-க்கும் Method, Path, Auth Role, Request Body, மற்றும் Response Shape ஆவணப்படுத்தவும்.`,
    keyTakeaways: [
      'Design at least 5 cohesive database entities with explicit foreign-key/ObjectId relationships.',
      'Add unique constraints and compound indexes for high-traffic queries.',
      'Publish an API contract before parallel frontend/backend coding starts.',
      'Plan seed data scripts early so every developer can test realistic records.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: 5-Entity Relationship Map',
        language: 'javascript',
        code: `const entities = ['User', 'Project', 'Task', 'Comment', 'Notification'];\nconsole.log('Capstone Entities:', entities.join(' -> '));`,
        expectedOutput: 'Capstone Entities: User -> Project -> Task -> Comment -> Notification',
        explanation: 'Cohesive relational model for a SaaS Project Tracker.',
      },
      {
        title: 'Program 2: API Endpoint Contract Entry',
        language: 'javascript',
        code: `const endpoint = { method: 'POST', path: '/api/v1/projects/:id/tasks', auth: 'Bearer JWT', status: 201 };\nconsole.log(endpoint);`,
        expectedOutput: "{ method: 'POST', path: '/api/v1/projects/:id/tasks', auth: 'Bearer JWT', status: 201 }",
        explanation: 'Unambiguous contract for frontend and backend integration.',
      },
    ],
    quiz: [
      { q: 'Why finalize the API Contract before building UI screens?', opts: ['Frontend and backend can be built cleanly against agreed JSON shapes', 'Skips database', 'Avoids CSS', 'Required by Vite'], a: 0 },
      { q: 'Where should unique constraints like User.email be enforced?', opts: ['Frontend only', 'Database schema level (unique index)', 'CSS', 'README'], a: 1 },
      { q: 'Why create a seed script early in Sprint 1?', opts: ['Provides realistic test data immediately across local and cloud DBs', 'Deletes tables', 'Replaces auth', 'Skips testing'], a: 0 },
      { q: 'What helps prevent duplicate join records (e.g. same student enrolled twice)?', opts: ['Compound unique index @@unique([student, course])', 'setTimeout', 'CSS class', 'localStorage'], a: 0 },
      { q: 'How many core entities does the Capstone schema target?', opts: ['1', '2', '5+ interconnected entities', '0'], a: 2 },
    ],
  },
  123: {
    title: 'Monorepo/Repo Setup, Git Branching & Core Server',
    language: 'bash',
    overview: 'Initialize a clean client/ + server/ Git repository with .gitignore, .env.example, feature-branch workflow, and a verified Express /health server connected to cloud DB.',
    tamilNotesMarkdown: `### 1. Repo Setup & Git Branching
- **Git Workflow:** \`main\` எப்போதும் clean & deployable ஆக இருக்க வேண்டும். புதிய features-க்கு \`feat/auth\`, \`feat/tasks\` branches உருவாக்கி PR/merge செய்யுங்கள்.
- **Core Server:** \`/api/v1/health\` + DB connection + \`helmet\` + \`cors\` + \`errorHandler\` Day 1-லேயே ready!`,
    keyTakeaways: [
      'Keep main clean and deployable; develop features in short-lived feat/* branches.',
      'Commit .gitignore and .env.example in the very first setup commit.',
      'Boot the Express server with /api/v1/health and DB connectivity verified first.',
      'Separate client/ and server/ dependencies cleanly.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Feature Branch Git Flow',
        language: 'bash',
        code: `git checkout -b feat/core-server\n# implement server + health check\ngit add .\ngit commit -m "feat: initialize core express server and db connection"`,
        expectedOutput: 'Clean isolated feature commit ready to merge into main.',
        explanation: 'Standard Git branching discipline for teams and capstones.',
      },
      {
        title: 'Program 2: Essential Root .gitignore',
        language: 'text',
        code: `node_modules/\n.env\nclient/dist/\n*.log`,
        expectedOutput: 'Keeps build artifacts, dependencies, and secrets out of Git history.',
        explanation: 'First file to configure in every repository.',
      },
    ],
    quiz: [
      { q: 'Why avoid committing directly to main during large team feature work?', opts: ['Feature branches isolate unfinished work and allow PR review before merging', 'Git forbids main commits', 'Faster CSS', 'Saves RAM'], a: 0 },
      { q: 'What should be committed in place of .env?', opts: ['.env.secret', '.env.example with empty/placeholder values', 'node_modules', 'dist/'], a: 1 },
      { q: 'What is the first endpoint to verify on the core server?', opts: ['/api/v1/health', '/admin/drop', '/login', '/static'], a: 0 },
      { q: 'What does Conventional Commits prefix "feat:" mean?', opts: ['Bug fix', 'New feature', 'Documentation only', 'Formatting'], a: 1 },
      { q: 'Which folder should always be gitignored?', opts: ['src/', 'node_modules/', 'routes/', 'prisma/'], a: 1 },
    ],
  },
  124: {
    title: 'Implementing Auth, JWT & Role-Based Permissions',
    language: 'javascript',
    overview: 'Implement Capstone Authentication & RBAC: Register/Login with bcrypt, Access/Refresh JWTs, protect() & requireRole() middlewares, and ownership guards.',
    tamilNotesMarkdown: `### 1. Capstone Auth & RBAC Implementation
- **Checklist:** Register (hashed password), Login (rate-limited + JWT), \`/auth/me\`, \`protect\` middleware, \`requireRole\`, மற்றும் resource ownership check!`,
    keyTakeaways: [
      'Hash passwords with bcrypt (10-12 rounds) and never return passwordHash in API responses.',
      'Protect private endpoints with protect() and admin endpoints with requireRole("admin").',
      'Enforce resource ownership checks on update/delete routes.',
      'Test 401 and 403 negative cases in Postman/Supertest.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe User Projection Helper',
        language: 'javascript',
        code: `const toPublicUser = ({ id, name, email, role }) => ({ id, name, email, role });\nconsole.log(toPublicUser({ id: '1', name: 'Asha', email: 'a@x.com', role: 'student', passwordHash: 'secret' }));`,
        expectedOutput: "{ id: '1', name: 'Asha', email: 'a@x.com', role: 'student' }",
        explanation: 'Guarantees sensitive hashes are stripped before sending JSON.',
      },
      {
        title: 'Program 2: RBAC Route Protection',
        language: 'javascript',
        code: `// router.use(protect);\n// router.delete('/users/:id', requireRole('admin'), deleteUser);`,
        expectedOutput: 'Applies JWT auth to all routes and restricts delete to admins.',
        explanation: 'Clean router-level auth guard.',
      },
    ],
    quiz: [
      { q: 'Which fields must NEVER be returned in /auth/login or /auth/me user objects?', opts: ['name and role', 'passwordHash and refreshTokenHash', 'email', 'id'], a: 1 },
      { q: 'What status should missing/expired JWT return?', opts: ['200', '400', '401 Unauthorized', '404'], a: 2 },
      { q: 'What status should valid student token hitting an admin-only endpoint return?', opts: ['401', '403 Forbidden', '404', '500'], a: 1 },
      { q: 'Why apply authLimiter to /auth/login?', opts: ['Stops brute-force password attacks', 'Speeds up DB', 'Adds CORS', 'Creates tokens'], a: 0 },
      { q: 'How do you prevent User A from deleting User B’s project?', opts: ['Check String(project.owner) === String(req.user.id)', 'Hide delete button in CSS only', 'Use GET', 'Skip auth'], a: 0 },
    ],
  },
  125: {
    title: 'Building Core CRUD Endpoints & Validation',
    language: 'javascript',
    overview: 'Implement Capstone Sprint 1 core domain CRUD APIs with Zod request validation, server-side pagination/filtering, and clean ApiResponse / ApiError envelopes.',
    tamilNotesMarkdown: `### 1. Capstone Core CRUD & Validation
- **Clean Pipeline:** \`protect\` -> \`validateBody(schema)\` -> \`asyncHandler(controller)\` -> \`service\` -> \`ApiResponse\`.
- **Edge Cases:** Empty search, invalid ID (404), unauthorized edit (403).`,
    keyTakeaways: [
      'Validate every POST/PATCH payload with Zod before touching the database.',
      'Use pagination and explicit field selection on all list endpoints.',
      'Keep controllers thin by delegating complex logic to services.',
      'Return 201 on creates and 404 when target IDs do not exist.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Validated Create Controller',
        language: 'javascript',
        code: `// export const createItem = asyncHandler(async (req, res) => {\n//   const item = await Item.create({ ...req.body, owner: req.user._id });\n//   res.status(201).json({ success: true, data: item });\n// });\nconsole.log('Always bind owner from req.user, never req.body');`,
        expectedOutput: 'Always bind owner from req.user, never req.body',
        explanation: 'Prevents spoofing resource ownership via request body.',
      },
      {
        title: 'Program 2: Safe Pagination Metadata',
        language: 'javascript',
        code: `const meta = (total, page, limit) => ({ total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) });\nconsole.log(meta(23, 1, 10));`,
        expectedOutput: '{ total: 23, page: 1, limit: 10, totalPages: 3 }',
        explanation: 'Consistent pagination metadata for frontend paginators.',
      },
    ],
    quiz: [
      { q: 'Where should the creator/owner ID of a newly created resource come from?', opts: ['req.body.userId', 'req.user._id (set by protect middleware)', 'req.query.owner', 'Hardcoded'], a: 1 },
      { q: 'What status code should invalid Zod req.body return?', opts: ['200', '400 Bad Request', '401', '500'], a: 1 },
      { q: 'Why paginate list endpoints?', opts: ['Keeps memory usage and response payloads fast as data grows', 'Required by CSS', 'Disables SQL', 'Avoids JWT'], a: 0 },
      { q: 'What should happen if PATCH /items/:id targets a non-existent ID?', opts: ['Create it silently', 'Return 404 Not Found', 'Return 200 null', 'Crash'], a: 1 },
      { q: 'Which middleware catches rejected async controller promises?', opts: ['asyncHandler', 'helmet', 'cors', 'morgan'], a: 0 },
    ],
  },
  126: {
    title: 'Sprint 1 Review, Postman Verification & Code Audit',
    language: 'javascript',
    overview: 'Conduct Capstone Sprint 1 review: export and run a full Postman collection covering Auth, RBAC, and Core CRUD, audit error handling, and verify zero secrets in Git.',
    tamilNotesMarkdown: `### 1. Sprint 1 Review & Audit
- **Verification:** Postman collection-இல் Register -> Login -> Create -> List -> Update -> Delete -> 401/403/400 error cases அனைத்தும் pass ஆக வேண்டும்.
- **Code Audit:** \`git status\` / \`git log\` சரிபார்த்து \`.env\` அல்லது \`console.log\` noise இல்லாமல் சுத்தம் செய்யவும்.`,
    keyTakeaways: [
      'Save a Postman collection inside docs/postman/ so teammates can verify every endpoint.',
      'Audit all routes for missing protect, validation, or ownership checks.',
      'Verify zero .env secrets were ever committed to Git history.',
      'Ensure Sprint 1 merges cleanly to main before Sprint 2 UI work begins.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Sprint 1 Backend Verification Checklist',
        language: 'javascript',
        code: `const sprint1 = ['Health 200', 'Auth Register/Login', 'RBAC 403 Check', 'Zod 400 Check', 'CRUD 200/201/404'];\nconsole.log('Sprint 1 Gates:', sprint1.length);`,
        expectedOutput: 'Sprint 1 Gates: 5',
        explanation: 'Gate checklist before starting frontend Sprint 2.',
      },
      {
        title: 'Program 2: Checking Git for Tracked .env',
        language: 'bash',
        code: `git ls-files | grep -E "^\\.env$" || echo "Safe: .env is not tracked"`,
        expectedOutput: 'Safe: .env is not tracked',
        explanation: 'Quick audit ensuring secrets are gitignored.',
      },
    ],
    quiz: [
      { q: 'What should be verified at the end of Backend Sprint 1?', opts: ['All CRUD, Auth, RBAC, and error cases pass in Postman/tests', 'Only CSS colors', 'Only README', 'Only icons'], a: 0 },
      { q: 'Why export a Postman collection to the repo?', opts: ['Enables repeatable API testing for the whole team', 'Replaces Express', 'Compresses images', 'Runs Vite'], a: 0 },
      { q: 'What command checks if .env was accidentally tracked by Git?', opts: ['git ls-files', 'npm start', 'ls -a', 'node -v'], a: 0 },
      { q: 'What should happen before starting Sprint 2 Frontend?', opts: ['Merge verified Sprint 1 backend to main', 'Delete backend', 'Reset DB forever', 'Remove .gitignore'], a: 0 },
      { q: 'Which negative tests must be included in Sprint 1 API audit?', opts: ['400 validation, 401 unauthenticated, 403 unauthorized, 404 missing', 'Only 200 OK', 'Only 301', 'None'], a: 0 },
    ],
  },
  127: {
    title: 'Frontend Shell, Routing & Auth Integration',
    language: 'jsx',
    overview: 'Start Capstone Sprint 2: scaffold the React + Tailwind frontend shell (Sidebar, Navbar, Theme toggle), configure Axios + silent refresh, and wire Login/Register + ProtectedRoute.',
    tamilNotesMarkdown: `### 1. Capstone Sprint 2: Frontend Shell & Auth
- **App Shell:** Responsive Sidebar (mobile drawer + desktop fixed), Topbar with User menu, React Router nested \`<Outlet />\`.
- **Auth Integration:** Axios instance -> AuthContext (\`/auth/me\`) -> Login/Register forms (RHF + Zod) -> \`ProtectedRoute\`.`,
    keyTakeaways: [
      'Build a responsive app shell with collapsible mobile navigation and persistent <Outlet />.',
      'Connect AuthContext to /api/v1/auth/me on mount so reloads keep users logged in.',
      'Wire Axios interceptors for Bearer tokens and 401 silent refresh.',
      'Add toast notifications for clear login/signup feedback.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Nested Protected App Shell Routes',
        language: 'jsx',
        code: `<Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>\n  <Route path="/dashboard" element={<Dashboard />} />\n  <Route path="/items" element={<ItemsPage />} />\n</Route>`,
        expectedOutput: 'Protects all inner dashboard routes under one shared AppShell.',
        explanation: 'Eliminates repeating ProtectedRoute and Sidebar on every page.',
      },
      {
        title: 'Program 2: Toast Error Wrapper',
        language: 'javascript',
        code: `// try { await login(data); toast.success('Welcome back!'); } catch (e) { toast.error(e.response?.data?.message || 'Login failed'); }`,
        expectedOutput: 'Shows clean success/error feedback toasts.',
        explanation: 'Consistent UX for async auth actions.',
      },
    ],
    quiz: [
      { q: 'How do you wrap multiple authenticated pages in one shared Sidebar layout?', opts: ['Parent Route with ProtectedRoute + AppShell + <Outlet />', 'Copy-paste Sidebar into 10 files', 'Use iframe', 'Reload page'], a: 0 },
      { q: 'Why call /auth/me when AuthProvider mounts?', opts: ['Restores authenticated user state on browser refresh', 'Logs user out', 'Clears localStorage', 'Fetches CSS'], a: 0 },
      { q: 'What happens if authLoading is ignored in ProtectedRoute?', opts: ['Logged-in users flash/redirect to /login on refresh', 'Faster load', 'Better SEO', 'Nothing'], a: 0 },
      { q: 'Which library provides lightweight toast notifications in React?', opts: ['react-hot-toast', 'morgan', 'helmet', 'prisma'], a: 0 },
      { q: 'How should the Sidebar behave on 375px mobile screens?', opts: ['Overflow horizontally', 'Collapse into a toggleable drawer/menu', 'Hide permanently', 'Cover entire screen forever'], a: 1 },
    ],
  },
  128: {
    title: 'Building Primary User Workflows & Forms',
    language: 'jsx',
    overview: 'Build the core interactive Capstone pages: Create/Edit forms with React Hook Form + Zod, optimistic/loading button states, confirmation modals, and live list updates.',
    tamilNotesMarkdown: `### 1. Primary User Workflows & Forms
- **Form UX:** Loading spinner on submit, inline Zod validation errors, pre-filled Edit modal (\`reset(existingItem)\`), மற்றும் Delete confirmation dialog.`,
    keyTakeaways: [
      'Reuse one FormModal component for both Create and Edit modes using RHF reset().',
      'Disable submit buttons while mutations are in flight to prevent duplicate records.',
      'Show confirmation prompts before destructive Delete actions.',
      'Update local list state or refetch cleanly after successful mutations.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Pre-filling RHF Edit Modal',
        language: 'jsx',
        code: `// useEffect(() => { reset(editingItem || { title: '', priority: 'medium' }); }, [editingItem, reset]);`,
        expectedOutput: 'Populates form fields cleanly when switching between Create and Edit.',
        explanation: 'Avoids stale form values across modal opens.',
      },
      {
        title: 'Program 2: Optimistic Delete Rollback Pattern',
        language: 'javascript',
        code: `// const prev = items; setItems(items.filter(i => i.id !== id));\n// try { await api.delete(\`/items/\${id}\`); } catch { setItems(prev); toast.error('Delete failed'); }`,
        expectedOutput: 'Instant UI feedback with safe rollback on API failure.',
        explanation: 'Responsive UX pattern for list deletions.',
      },
    ],
    quiz: [
      { q: 'How do you populate React Hook Form fields when opening an Edit modal?', opts: ['Call reset(itemData) in useEffect', 'Reload page', 'Mutate DOM input.value directly', 'Use var'], a: 0 },
      { q: 'Why disable the Save button while isSubmitting is true?', opts: ['Prevents accidental double-creation on slow networks', 'Changes font', 'Clears form', 'Skips validation'], a: 0 },
      { q: 'What should happen if an optimistic delete API call fails?', opts: ['Leave item deleted in UI', 'Restore previous items array and show error toast', 'Crash app', 'Log out'], a: 1 },
      { q: 'Why use a confirmation modal before DELETE?', opts: ['Prevents irreversible accidental data loss', 'Required by Express', 'Faster CSS', 'Adds SEO'], a: 0 },
      { q: 'Where should form validation schemas live for clean reuse?', opts: ['Shared validation/ folder or schema file', 'Inline CSS', 'index.html', 'package.json'], a: 0 },
    ],
  },
  129: {
    title: 'Role Dashboards, Analytics & Search/Filter UI',
    language: 'jsx',
    overview: 'Build role-specific dashboards (Student/User vs Admin) with KPI summary cards, data visualizations/progress bars, debounced search, multi-filter controls, and pagination UI.',
    tamilNotesMarkdown: `### 1. Role Dashboards, Analytics & Search UI
- **KPI Cards:** Total Count, Completion %, Active Streak, Revenue/Growth metrics.
- **Search & Pagination:** \`useDebounce\` search + Category filter + Previous/Next pagination synced with URL.`,
    keyTakeaways: [
      'Tailor dashboard KPIs and actions to each user role (Student vs Admin).',
      'Use debounced search and URLSearchParams for smooth, shareable filtering.',
      'Display clear Loading skeletons while analytics data loads.',
      'Build accessible Prev/Next pagination controls showing current page and totalPages.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Accessible Pagination Bar Component',
        language: 'jsx',
        code: `export function Pagination({ page, totalPages, onPage }) {\n  if (totalPages <= 1) return null;\n  return (\n    <div className="flex items-center gap-3">\n      <button disabled={page <= 1} onClick={() => onPage(page - 1)}>Prev</button>\n      <span>Page {page} of {totalPages}</span>\n      <button disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</button>\n    </div>\n  );\n}`,
        expectedOutput: 'Renders Prev/Next controls with boundary disabled states.',
        explanation: 'Clean reusable paginator for dashboards and catalogs.',
      },
      {
        title: 'Program 2: Progress Percentage Bar',
        language: 'jsx',
        code: `export function ProgressBar({ pct }) {\n  const clamped = Math.min(100, Math.max(0, pct));\n  return <div className="w-full bg-slate-200 rounded-full h-2.5"><div className="bg-blue-600 h-2.5 rounded-full" style={{ width: \`\${clamped}%\` }} /></div>;\n}`,
        expectedOutput: 'Clamped 0-100% visual progress bar.',
        explanation: 'Prevents CSS overflow if percentage exceeds 100.',
      },
    ],
    quiz: [
      { q: 'When should Prev button in Pagination be disabled?', opts: ['page <= 1', 'page === totalPages', 'Never', 'Always'], a: 0 },
      { q: 'Why clamp progress bar percentages between 0 and 100?', opts: ['Prevents visual width overflow bugs', 'Required by SQL', 'Faster JS', 'Adds auth'], a: 0 },
      { q: 'What should render when totalPages <= 1?', opts: ['Nothing (return null) to keep UI clean', 'Disabled 10 buttons', '404 error', 'Alert'], a: 0 },
      { q: 'Which hook prevents excessive API calls while typing in a dashboard search bar?', opts: ['useDebounce', 'useId', 'useRef', 'useContext'], a: 0 },
      { q: 'Why separate Admin analytics widgets from Student dashboard views?', opts: ['Each role sees only relevant KPIs and permitted actions', 'Faster CSS', 'Smaller HTML', 'Avoids React Router'], a: 0 },
    ],
  },
  130: {
    title: 'Third-Party Integration (Payments / AI / Cloud / Socket)',
    language: 'javascript',
    overview: 'Integrate at least one high-impact third-party capability into your Capstone: Gemini AI Assistant, Stripe/Razorpay Checkout, Cloudinary File Upload, or Socket.io Live Notifications.',
    tamilNotesMarkdown: `### 1. Third-Party Integration
- **Options:** AI Study/Summary Assistant (Gemini API via backend), Cloud Image Upload (Cloudinary), Payment Checkout (Razorpay/Stripe mock+webhook), அல்லது Live Alerts (Socket.io).
- **Resilience:** External service fail ஆனால் app crash ஆகாமல் graceful fallback & clear error message காட்ட வேண்டும்!`,
    keyTakeaways: [
      'Keep all third-party API secrets strictly on the Express backend.',
      'Build graceful fallbacks/mock modes so local development works offline or without paid keys.',
      'Handle third-party timeouts and rate limits with clear user-facing errors.',
      'Log integration events for easy debugging.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Graceful Mock Fallback Pattern',
        language: 'javascript',
        code: `async function sendEmailOrMock(to, subject) {\n  if (!process.env.SMTP_HOST) {\n    console.log(\`[MOCK EMAIL] To: \${to} | Subject: \${subject}\`);\n    return { mocked: true };\n  }\n  return { mocked: false };\n}\nconsole.log(await sendEmailOrMock('user@demo.com', 'Welcome'));`,
        expectedOutput: '{ mocked: true }',
        explanation: 'Keeps dev/staging workflows working even without external SMTP credentials.',
      },
      {
        title: 'Program 2: Timeout Guard with AbortSignal',
        language: 'javascript',
        code: `// fetch(externalApiUrl, { signal: AbortSignal.timeout(8000) })`,
        expectedOutput: 'Prevents hanging serverless functions if third-party APIs stall.',
        explanation: 'Built-in Node 20+ AbortSignal.timeout() resilience.',
      },
    ],
    quiz: [
      { q: 'Why add a timeout (e.g. AbortSignal.timeout(8000)) to external API calls?', opts: ['Prevents slow third-party APIs from hanging your server/lambda', 'Makes CSS faster', 'Compresses JSON', 'Skips auth'], a: 0 },
      { q: 'Why include a mock/dev fallback for email or payment gateways?', opts: ['Allows safe local development and testing without charging real cards', 'Disables security in prod', 'Avoids Git', 'Replaces DB'], a: 0 },
      { q: 'Where must Stripe/Razorpay/Gemini secret keys be used?', opts: ['Backend server only', 'React components', 'HTML meta tags', 'URL query'], a: 0 },
      { q: 'What should happen if a third-party AI or upload service returns 503?', opts: ['Show a friendly retry message and keep core app working', 'Crash entire React app', 'Delete user', 'Expose API key'], a: 0 },
      { q: 'Which Node built-in creates an automatic timeout AbortSignal?', opts: ['AbortSignal.timeout(ms)', 'setTimeout.abort()', 'Promise.stop()', 'http.cancel()'], a: 0 },
    ],
  },
  131: {
    title: 'Mobile Responsiveness, Accessibility & Loading States',
    language: 'jsx',
    overview: 'Polish Capstone UI quality: verify 375px mobile layouts, semantic landmarks, keyboard focus rings, ARIA labels for icon buttons, and skeleton loading states.',
    tamilNotesMarkdown: `### 1. Mobile Polish, Accessibility & Loading States
- **Mobile 375px:** Horizontal scroll (\`overflow-x\`) இல்லாமல் tables/cards மடங்க வேண்டும்.
- **Accessibility:** Icon-only buttons-க்கு \`aria-label="Close modal"\`, proper \`<label>\`, visible \`:focus-visible\` ring.
- **Loading Skeletons:** Blank screen-க்குப் பதிலாக animated pulse skeleton cards காட்டுங்கள்.`,
    keyTakeaways: [
      'Add aria-label to all icon-only buttons (menu toggle, close modal, delete icon).',
      'Wrap wide tables in overflow-x-auto or convert to card layout on mobile.',
      'Use animated skeleton placeholders instead of jarring layout jumps during fetches.',
      'Test full keyboard navigation using Tab, Shift+Tab, Enter, and Escape.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Accessible Icon Button & Skeleton Card',
        language: 'jsx',
        code: `export function CardSkeleton() {\n  return <div className="h-32 rounded-xl bg-slate-200 animate-pulse" aria-hidden="true" />;\n}\n// <button aria-label="Close dialog" onClick={onClose}><XIcon /></button>`,
        expectedOutput: 'Smooth pulse skeleton + screen-reader accessible icon button.',
        explanation: 'Combines visual polish with WCAG accessibility.',
      },
      {
        title: 'Program 2: Responsive Table Wrapper',
        language: 'jsx',
        code: `<div className="w-full overflow-x-auto rounded-xl border"><table className="min-w-full">...</table></div>`,
        expectedOutput: 'Prevents wide admin tables from breaking mobile 375px viewport width.',
        explanation: 'Clean horizontal scroll containment for data tables.',
      },
    ],
    quiz: [
      { q: 'What attribute is essential on an icon-only <button> for screen readers?', opts: ['title only', 'aria-label', 'data-icon', 'placeholder'], a: 1 },
      { q: 'How do you prevent a wide data table from breaking mobile 375px layout?', opts: ['Wrap table in overflow-x-auto container', 'Hide table on all screens', 'Use font-size: 2px', 'Remove headers'], a: 0 },
      { q: 'Why use skeleton loaders instead of blank screens while fetching?', opts: ['Reduces perceived wait time and prevents layout shift', 'Skips API call', 'Improves SQL', 'Hashes JWT'], a: 0 },
      { q: 'Which pseudo-class shows focus outlines cleanly for keyboard Tab users?', opts: [':hover', ':focus-visible', ':active', ':visited'], a: 1 },
      { q: 'What attribute hides decorative skeleton boxes from screen readers?', opts: ['aria-hidden="true"', 'role="alert"', 'tabIndex={0}', 'alt=""'], a: 0 },
    ],
  },
  132: {
    title: 'Sprint 2 Demo & Peer Code Review',
    language: 'markdown',
    overview: 'Demonstrate the end-to-end Capstone Sprint 2 UI + API workflows, conduct structured peer code reviews (readability, duplication, security, edge cases), and log Sprint 3 backlog.',
    tamilNotesMarkdown: `### 1. Sprint 2 Demo & Code Review
- **Demo Flow:** Live walkthrough of Auth -> Core CRUD -> Role Dashboard -> Third-Party Feature -> Mobile 375px view.
- **Code Review Checklist:** No hardcoded secrets, no duplicated logic, clean error handling, zero console errors.`,
    keyTakeaways: [
      'Demo real user journeys end-to-end rather than showing static code files.',
      'Review PRs for security gaps, duplicated logic, missing loading/error states, and naming clarity.',
      'Convert any discovered bugs into prioritized Sprint 3 tasks.',
      'Keep feedback constructive, specific, and actionable.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: PR Code Review Checklist',
        language: 'markdown',
        code: `- [ ] Zero secrets or hardcoded localhost URLs\n- [ ] Input validation on both client & server\n- [ ] Loading, Error, and Empty states handled\n- [ ] Mobile 375px & Keyboard navigation verified`,
        expectedOutput: 'Actionable peer review checklist.',
        explanation: 'Ensures consistent engineering quality across the team.',
      },
      {
        title: 'Program 2: Demo Script Timing',
        language: 'javascript',
        code: `const demo = { intro: '30s', userFlow: '90s', adminFlow: '45s', architecture: '30s' };\nconsole.log('Total Demo ~3 min:', demo);`,
        expectedOutput: 'Structured 3-minute sprint demo outline.',
        explanation: 'Keeps presentations crisp and engaging.',
      },
    ],
    quiz: [
      { q: 'What should a Sprint 2 Demo focus on?', opts: ['Working end-to-end user workflows in the live app', 'Reading package.json line by line', 'Showing empty folders', 'Scrolling CSS'], a: 0 },
      { q: 'What is a key thing to check during peer code review?', opts: ['Security guards, error handling, code clarity, and no duplicated logic', 'Only variable length', 'Comment font', 'Desktop wallpaper'], a: 0 },
      { q: 'What should happen to bugs found during Sprint 2 Demo?', opts: ['Ignore them', 'Log and prioritize them into Sprint 3 backlog', 'Delete the repo', 'Blame CSS'], a: 1 },
      { q: 'Why check for hardcoded localhost URLs before Sprint 3?', opts: ['Hardcoded localhost breaks production cloud deployments', 'Faster local dev', 'Required by HTML', 'Adds colors'], a: 0 },
      { q: 'How should code review feedback be written?', opts: ['Specific, constructive, and explaining why', 'Vague one-word replies', 'Personal attacks', 'All caps'], a: 0 },
    ],
  },
  133: {
    title: 'Automated Testing & Edge-Case Bug Hunting',
    language: 'javascript',
    overview: 'Write automated Vitest/Supertest + React Testing Library tests for Capstone critical paths and hunt edge-case bugs (empty inputs, expired tokens, race conditions, 404 IDs).',
    tamilNotesMarkdown: `### 1. Sprint 3: Automated Testing & Bug Hunting
- **Critical Path Tests:** Auth Login (valid + invalid), Protected route 401, Role 403, Core Create/List, Frontend component render & click!
- **Edge Cases:** Duplicate email signup, 0 items, rapid double-click submit.`,
    keyTakeaways: [
      'Cover critical revenue/auth/CRUD paths with automated integration tests first.',
      'Explicitly test negative cases: invalid payloads (400), missing auth (401), wrong role (403).',
      'Verify edge cases like empty lists, long strings, special characters, and double-clicks.',
      'Ensure all tests pass in CI before production deployment.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Edge-Case Test Matrix',
        language: 'javascript',
        code: `const edgeCases = ['Empty string input', 'Duplicate email 409/400', 'Expired JWT 401', 'Wrong role 403', 'Missing ID 404'];\nconsole.log('Edge cases covered:', edgeCases.length);`,
        expectedOutput: 'Edge cases covered: 5',
        explanation: 'Systematic checklist for backend & frontend QA.',
      },
      {
        title: 'Program 2: Double-Click Guard Helper',
        language: 'javascript',
        code: `let inFlight = false;\nasync function submitOnce(fn) {\n  if (inFlight) return;\n  inFlight = true;\n  try { return await fn(); } finally { inFlight = false; }\n}\nconsole.log(typeof submitOnce);`,
        expectedOutput: 'function',
        explanation: 'Prevents duplicate mutations from rapid clicks.',
      },
    ],
    quiz: [
      { q: 'Which paths should be prioritized for automated tests in a Capstone?', opts: ['Critical auth, RBAC, and core CRUD workflows', 'Static footer text only', 'CSS margin values', 'Favicon'], a: 0 },
      { q: 'What status code should an invalid or expired token test assert?', opts: ['200', '401', '404', '500'], a: 1 },
      { q: 'What happens if a user double-clicks a Submit button without a guard?', opts: ['May create duplicate database records', 'Improves speed', 'Fixes validation', 'Nothing'], a: 0 },
      { q: 'Why test empty-array edge cases in UI components?', opts: ['Ensures EmptyState renders instead of crashing on undefined[0]', 'Faster CSS', 'Required by Node', 'Adds SEO'], a: 0 },
      { q: 'When should the full test suite run?', opts: ['Before every merge/deploy (and in CI)', 'Once a year', 'Never', 'Only after crash'], a: 0 },
    ],
  },
  134: {
    title: 'Security Hardening & Performance Optimization',
    language: 'javascript',
    overview: 'Conduct a pre-launch security & performance audit: helmet, strict CORS, rate limiting, compression, DB indexes, React lazy code-splitting, and Lighthouse checks.',
    tamilNotesMarkdown: `### 1. Security Hardening & Performance
- **Security:** \`helmet()\`, strict \`CORS\`, \`rateLimit\`, password/secret checks, no stack traces in prod.
- **Performance:** \`compression()\`, DB indexes, React \`React.lazy()\` route splitting, optimized images.`,
    keyTakeaways: [
      'Enable gzip/brotli compression and React.lazy() route code-splitting for faster initial load.',
      'Verify DB indexes exist on every foreign key, slug, and frequent filter column.',
      'Audit helmet, CORS origins, rate limiters, and production error masking.',
      'Run Chrome Lighthouse to verify Performance, Accessibility, Best Practices, and SEO scores.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: React.lazy Route Code Splitting',
        language: 'jsx',
        code: `import { lazy, Suspense } from 'react';\nconst AdminDashboard = lazy(() => import('./pages/AdminDashboard'));\n// Wrap in <Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>`,
        expectedOutput: 'Splits heavy Admin bundle out of initial student page load.',
        explanation: 'Reduces initial JS download size significantly.',
      },
      {
        title: 'Program 2: Production Error Masking Check',
        language: 'javascript',
        code: `const isProd = process.env.NODE_ENV === 'production';\nconst payload = { success: false, message: 'Server error', ...(isProd ? {} : { stack: 'trace' }) };\nconsole.log(payload);`,
        expectedOutput: 'Omits stack trace when NODE_ENV === "production".',
        explanation: 'Prevents leaking internal code paths.',
      },
    ],
    quiz: [
      { q: 'What does React.lazy(() => import("./Admin")) improve?', opts: ['Initial bundle size & Time to Interactive via code splitting', 'Database speed', 'JWT security', 'CSS colors'], a: 0 },
      { q: 'Which component must wrap a React.lazy component?', opts: ['<ErrorBoundary>', '<Suspense fallback={...}>', '<BrowserRouter>', '<StrictMode>'], a: 1 },
      { q: 'Which Express middleware compresses JSON/text responses?', opts: ['compression()', 'multer()', 'morgan()', 'dotenv()'], a: 0 },
      { q: 'What tool in Chrome DevTools audits Performance, Accessibility, and SEO?', opts: ['Lighthouse', 'Sources', 'Memory', 'Application'], a: 0 },
      { q: 'Why strip error.stack in production API responses?', opts: ['Prevents exposing internal paths and dependencies to attackers', 'Smaller CSS', 'Faster React', 'Required by Vite'], a: 0 },
    ],
  },
  135: {
    title: 'Production Cloud Deployment (Frontend, Backend & Atlas)',
    language: 'json',
    overview: 'Deploy the Capstone to production (Vercel + Neon PostgreSQL / MongoDB Atlas), configure all environment variables, seed production data safely, and verify live HTTPS flows.',
    tamilNotesMarkdown: `### 1. Capstone Production Deployment
- **Checklist:** Production DB provisioned & schema pushed -> Seeded -> Env vars set in Vercel -> Deployed -> Live smoke test on \`/api/v1/health\`, \`/login\`, and core workflows!`,
    keyTakeaways: [
      'Provision separate production DB credentials (never reuse local dev databases).',
      'Push schema/migrations and seed essential initial data before opening to users.',
      'Verify direct URL refreshes, API auth, and file/third-party integrations on the live HTTPS URL.',
      'Inspect Vercel/cloud runtime logs right after launch.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Production Env Checklist',
        language: 'javascript',
        code: `const requiredProdEnv = ['DATABASE_URL', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'CLIENT_URL'];\nconsole.log('Required Env Keys:', requiredProdEnv.length);`,
        expectedOutput: 'Required Env Keys: 4',
        explanation: 'Core secrets required for every production MERN deployment.',
      },
      {
        title: 'Program 2: Live Smoke Test Runner',
        language: 'javascript',
        code: `// Verify: GET /api/v1/health === 200, GET /login === 200, POST /api/v1/auth/login === 200`,
        expectedOutput: 'Confirms live frontend, routing, API, and DB all work together.',
        explanation: 'Final verification after every production deploy.',
      },
    ],
    quiz: [
      { q: 'What should you do right after deploying to Vercel?', opts: ['Assume it works without checking', 'Test /api/v1/health, direct route refresh (/login), and live login/CRUD', 'Delete GitHub repo', 'Share .env'], a: 1 },
      { q: 'Why use separate databases for local dev and production?', opts: ['Prevents test/seed resets from corrupting real user data', 'Required by HTML', 'Faster CSS', 'Smaller JSON'], a: 0 },
      { q: 'What happens if JWT_ACCESS_SECRET is weak or default in production?', opts: ['Attackers could forge valid JWT tokens', 'Faster login', 'Better SEO', 'Nothing'], a: 0 },
      { q: 'Why verify direct browser refresh on /dashboard after deploying?', opts: ['Confirms SPA rewrite rules serve index.html cleanly', 'Clears cookies', 'Tests bcrypt', 'Minifies JS'], a: 0 },
      { q: 'Where do you inspect serverless runtime errors on Vercel?', opts: ['Vercel Dashboard -> Deployments -> Logs / Functions', 'package.json', 'index.html', 'CSS'], a: 0 },
    ],
  },
  136: {
    title: 'Writing a Pro README, Architecture Diagrams & Env Docs',
    language: 'markdown',
    overview: 'Craft an impressive GitHub README.md with live demo link, demo credentials, tech stack, Mermaid architecture diagram, API summary, screenshots, and local setup instructions.',
    tamilNotesMarkdown: `### 1. Pro GitHub README & Architecture Docs
- **Recruiter Impression:** ஒரு recruiter உங்கள் GitHub repo திறந்த 30 நொடிகளில்: 1) Live Demo URL, 2) Demo Login credentials, 3) Screenshots, 4) Tech Stack, 5) Architecture Diagram பார்க்க வேண்டும்!`,
    keyTakeaways: [
      'Put the Live Demo URL, screenshots, and Demo Student/Admin credentials at the top of README.md.',
      'Include a clear Mermaid architecture diagram showing Client -> API -> Database flow.',
      'Document exact local setup steps (clone, env copy, install, seed, dev).',
      'List key engineering highlights (RBAC, caching, validation, testing) concisely.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Pro README Structure Template',
        language: 'markdown',
        code: `# Project Name\n> One-line value proposition + **Live Demo:** https://...\n\n## Tech Stack\nReact, Tailwind CSS, Node.js, Express, PostgreSQL/MongoDB\n\n## Demo Credentials\n- Student: student@demo.com / Student@123\n\n## Local Setup\n1. \`cp .env.example .env\`\n2. \`npm install && npm run dev\``,
        expectedOutput: 'Recruiter-ready README structure.',
        explanation: 'Makes it effortless for evaluators to try your project.',
      },
      {
        title: 'Program 2: Mermaid Architecture Block',
        language: 'markdown',
        code: `\`\`\`mermaid\nflowchart LR\n  Browser[React + Vite] -->|"/api/v1/*"| API[Express Serverless]\n  API --> DB[(Neon PostgreSQL)]\n\`\`\``,
        expectedOutput: 'Renders visual system diagram directly inside GitHub README.',
        explanation: 'GitHub natively renders Mermaid fenced blocks.',
      },
    ],
    quiz: [
      { q: 'What should appear near the very top of a portfolio project README.md?', opts: ['Live Demo link, screenshots, and demo login credentials', 'Full node_modules list', 'Your real .env secrets', 'Raw error logs'], a: 0 },
      { q: 'Which diagram syntax does GitHub render natively inside Markdown?', opts: ['Mermaid', 'Photoshop', 'Excel', 'Flash'], a: 0 },
      { q: 'Why provide Demo Student/Admin credentials in the README?', opts: ['Recruiters can test the live app in 10 seconds without registering', 'Required by npm', 'Improves SQL', 'Hides bugs'], a: 0 },
      { q: 'Which file should local setup instructions tell developers to copy?', opts: ['.env.example -> .env', 'package-lock.json', 'dist/', '.git/'], a: 0 },
      { q: 'Why document key engineering decisions (e.g. JWT rotation, Redis caching)?', opts: ['Highlights senior engineering thinking beyond basic CRUD', 'Makes README longer for no reason', 'Disables tests', 'Replaces code'], a: 0 },
    ],
  },
  137: {
    title: 'Recording a 3-Minute Product Demo Video',
    language: 'markdown',
    overview: 'Plan and record a crisp 3-minute product demo video (problem -> live walkthrough -> role features -> technical architecture highlight) for LinkedIn, GitHub, and interviews.',
    tamilNotesMarkdown: `### 1. 3-Minute Product Demo Video
- **Structure (180 seconds):**
  - 0:00–0:25: Problem & Value Proposition
  - 0:25–1:45: Live Student/User Walkthrough
  - 1:45–2:30: Admin Dashboard & Key Technical Highlight (RBAC/AI/Caching)
  - 2:30–3:00: Architecture Summary & GitHub/Live Link.`,
    keyTakeaways: [
      'Keep demo videos tight (~2.5 to 3 minutes) with a prepared script and seeded data.',
      'Zoom browser to 110%-125% and hide personal bookmarks/tabs before recording.',
      'Show the live deployed URL working smoothly rather than scrolling through code.',
      'Close with a 30-second architecture & tech-stack summary.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: 3-Minute Demo Shot List',
        language: 'markdown',
        code: `1. **Hook (20s):** What problem does this app solve?\n2. **User Flow (70s):** Sign in -> Core feature -> Responsive mobile view\n3. **Admin/Tech (60s):** RBAC dashboard + third-party/API highlight\n4. **Wrap-up (30s):** Stack, CI/Tests, and Live URL`,
        expectedOutput: 'Structured 180-second recording plan.',
        explanation: 'Prevents rambling and keeps viewers engaged.',
      },
      {
        title: 'Program 2: Pre-Recording Environment Prep',
        language: 'javascript',
        code: `const prep = ['Clean browser profile', 'Zoom 115%', 'Seeded realistic data', 'Mic check 5s test'];\nconsole.log('Recording Prep:', prep.join(', '));`,
        expectedOutput: 'Recording Prep: Clean browser profile, Zoom 115%, Seeded realistic data, Mic check 5s test',
        explanation: 'Ensures crisp audio and visuals on the first take.',
      },
    ],
    quiz: [
      { q: 'What is the ideal length for a portfolio project demo video?', opts: ['15 seconds', '2 to 3 minutes', '45 minutes', '2 hours'], a: 1 },
      { q: 'What should you show during most of the demo video?', opts: ['Live working app flows in the browser', 'Installing npm packages', 'Scrolling node_modules', 'Blank terminal'], a: 0 },
      { q: 'Why zoom the browser slightly (110%-125%) when screen recording?', opts: ['Makes UI text legible on mobile LinkedIn/YouTube feeds', 'Faster API', 'Fixes CSS', 'Required by Loom'], a: 0 },
      { q: 'What should you do with sensitive tabs or .env files before recording?', opts: ['Close them completely', 'Show them on camera', 'Zoom in on them', 'Post them'], a: 0 },
      { q: 'What makes the closing 30 seconds impactful?', opts: ['Summarizing architecture, testing, and sharing the live URL', 'Saying nothing', 'Closing browser abruptly', 'Listing CSS colors'], a: 0 },
    ],
  },
  138: {
    title: 'Capstone Final Presentation & Rubric Evaluation',
    language: 'markdown',
    overview: 'Present your live deployed Capstone project against the production rubric: Architecture (20%), Auth & Security (20%), Core Functionality (25%), UI/UX & Responsiveness (15%), Testing & Docs (20%).',
    tamilNotesMarkdown: `### 1. Capstone Final Presentation & Rubric
- **Evaluation Pillars:** Architecture & Code Quality, Security (JWT/RBAC/Validation), End-to-End Functionality, Responsive UI/UX, Automated Tests + Pro README + Live Deployment!`,
    keyTakeaways: [
      'Demonstrate live production URL, role flows, error handling, and automated test results.',
      'Be ready to explain trade-offs (SQL vs NoSQL, Context vs Zustand, CSR vs SSR).',
      'Highlight challenges solved during debugging (CORS, deployment, schema design).',
      'Incorporate mentor feedback into final polish commits.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Capstone Evaluation Rubric Calculator',
        language: 'javascript',
        code: `const rubric = { architecture: 20, security: 20, functionality: 25, uiux: 15, testingDocs: 20 };\nconst maxScore = Object.values(rubric).reduce((a, b) => a + b, 0);\nconsole.log('Total Rubric Points:', maxScore);`,
        expectedOutput: 'Total Rubric Points: 100',
        explanation: 'Balanced 100-point full-stack grading rubric.',
      },
      {
        title: 'Program 2: Trade-off Talking Points',
        language: 'javascript',
        code: `const tradeoffs = ['JWT 15m + Refresh 7d vs Long-lived JWT', 'Server-side price calc vs Client calc', 'Prisma/SQL vs Mongoose'];\nconsole.log(tradeoffs);`,
        expectedOutput: 'Prepares concise architectural defense for Q&A.',
        explanation: 'Interviewers love hearing why you chose a pattern.',
      },
    ],
    quiz: [
      { q: 'What distinguishes a senior-level Capstone presentation?', opts: ['Explaining architectural trade-offs, security, and live edge-case handling', 'Reading every line of HTML', 'Showing only localhost screenshots', 'Skipping Q&A'], a: 0 },
      { q: 'Which area checks password hashing, RBAC, and Zod validation?', opts: ['Security', 'Typography', 'Favicon', 'Footer'], a: 0 },
      { q: 'Why must the Capstone be evaluated on a live deployed URL rather than localhost only?', opts: ['Proves production build, env vars, DB, and SPA routing work in the real world', 'Localhost is slower', 'GitHub requires it', 'CSS changes'], a: 0 },
      { q: 'What should you do when an evaluator asks about a missing feature or edge case?', opts: ['Acknowledge honestly and explain how you would design/implement it next', 'Claim it exists when it does not', 'Close the tab', 'Blame browser'], a: 0 },
      { q: 'What total weight do Testing, Docs, and Security carry together in the rubric?', opts: ['10%', '40%', '100%', '0%'], a: 1 },
    ],
  },
  139: {
    title: 'Developer Portfolio, GitHub & LinkedIn Profile Optimization',
    language: 'markdown',
    overview: 'Complete P21 Career Readiness: polish your Developer Portfolio website, pin top 3–4 full-stack GitHub repos with live links & clean commits, and optimize your LinkedIn headline/Featured section.',
    tamilNotesMarkdown: `### 1. Portfolio, GitHub & LinkedIn Optimization (P21)
- **GitHub:** Top 4 repos pin செய்யுங்கள்; ஒவ்வொரு repo-விலும் Live URL + Description + Clean README இருக்க வேண்டும்.
- **LinkedIn:** Headline = "Full Stack MERN Developer | React, TypeScript, Node.js, PostgreSQL/MongoDB" + Featured section-இல் Live Portfolio & Demo Video!`,
    keyTakeaways: [
      'Pin your strongest 3-4 full-stack repositories on GitHub with Live Demo URLs set.',
      'Write a clear keyword-rich LinkedIn Headline and About summary with measurable project outcomes.',
      'Feature your Capstone Demo Video and Portfolio URL in LinkedIn Featured section.',
      'Ensure every link on your portfolio (Live Demo, GitHub, Resume, Email) works with zero 404s.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Portfolio Link Audit Script',
        language: 'javascript',
        code: `const portfolioLinks = ['https://msr-learning-portal.vercel.app', 'https://github.com/sounderrajan-07/MSR-learning-portal'];\nconsole.log('Verify HTTP 200 for all:', portfolioLinks.length, 'links');`,
        expectedOutput: 'Verify HTTP 200 for all: 2 links',
        explanation: 'Never send a portfolio with broken 404 project links.',
      },
      {
        title: 'Program 2: LinkedIn Headline Formula',
        language: 'text',
        code: `Full Stack Developer (MERN & Next.js) | React, TypeScript, Node.js, PostgreSQL, Docker | Building Scalable Web Apps`,
        expectedOutput: 'Searchable, clear recruiter-friendly LinkedIn headline.',
        explanation: 'Includes exact stack keywords recruiters search for.',
      },
    ],
    quiz: [
      { q: 'How many repositories should you pin on your GitHub profile?', opts: ['0', '3 to 4 best full-stack projects with live links', '50 tiny tutorial forks', 'Only private repos'], a: 1 },
      { q: 'What makes a strong LinkedIn Headline for a MERN developer?', opts: ['"Looking for job"', 'Specific role + core stack keywords (React, Node.js, TypeScript, SQL/MongoDB)', '"Student"', 'Emoji only'], a: 1 },
      { q: 'Where should you showcase your 3-minute Capstone demo video on LinkedIn?', opts: ['Featured section', 'Hidden in comments', 'Never post it', 'In password field'], a: 0 },
      { q: 'What should you verify on your portfolio before applying to jobs?', opts: ['Every Live Demo, GitHub, and Resume link loads with 200 OK', 'Only desktop hover color', 'Only font size', 'Nothing'], a: 0 },
      { q: 'Why include measurable project details (e.g. "144-day LMS with RBAC & JWT")?', opts: ['Shows real engineering scope and impact', 'Fills empty space', 'Required by CSS', 'Replaces GitHub'], a: 0 },
    ],
  },
  140: {
    title: 'Technical Resume, Client Communication, Requirement Gathering & Estimation',
    language: 'markdown',
    overview: 'Craft an ATS-friendly 1-page technical resume using XYZ impact bullets, and master freelance/client engineering skills: requirement gathering, scope clarity, and realistic task estimation.',
    tamilNotesMarkdown: `### 1. ATS Resume & Client Communication
- **XYZ Resume Bullet:** "Accomplished [X] as measured by [Y], by doing [Z]" — எ.கா. "Built a full-stack LMS supporting 144 lessons and RBAC auth using React, Express, and PostgreSQL."
- **Client Estimation:** Break work into milestones + 20% buffer for QA/deployment + clear written scope!`,
    keyTakeaways: [
      'Keep technical resumes to 1 clean single-column page for ATS readability.',
      'Write action-oriented project bullets highlighting architecture, stack, and measurable outcomes.',
      'In client projects, document scope, milestones, and acceptance criteria before quoting timelines.',
      'Include a 20% buffer in estimates for testing, bug fixes, and deployment.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: XYZ Impact Resume Bullet Template',
        language: 'markdown',
        code: `- Engineered a multi-service MERN & PostgreSQL Learning Portal with JWT refresh rotation, RBAC, and automated PDF/PPTX generation, deployed on Vercel with CI checks.`,
        expectedOutput: 'Strong, specific engineering bullet point.',
        explanation: 'Highlights concrete technical depth.',
      },
      {
        title: 'Program 2: Milestone Estimation with 20% QA Buffer',
        language: 'javascript',
        code: `const devHours = 40;\nconst totalEstimate = Math.ceil(devHours * 1.2);\nconsole.log('Quoted Hours (incl. 20% QA/Deploy buffer):', totalEstimate);`,
        expectedOutput: 'Quoted Hours (incl. 20% QA/Deploy buffer): 48',
        explanation: 'Prevents underestimating testing and deployment time.',
      },
    ],
    quiz: [
      { q: 'What format is safest for Applicant Tracking Systems (ATS)?', opts: ['Clean 1-page single-column PDF with selectable text', 'Multi-column PNG image', 'WordArt', '10-page doc'], a: 0 },
      { q: 'Why add a ~20% buffer when estimating freelance/client features?', opts: ['Accounts for edge-case debugging, QA, and deployment surprises', 'To overcharge unfairly', 'Required by Express', 'Avoids Git'], a: 0 },
      { q: 'What should happen before coding a client project?', opts: ['Agree on written scope, milestones, and deliverables', 'Start coding without talking', 'Guess price blindly', 'Skip DB design'], a: 0 },
      { q: 'What makes a strong resume project bullet?', opts: ['Action verb + technical implementation + measurable result', 'Single word "Website"', 'List of hobbies', 'Paragraph of 200 words'], a: 0 },
      { q: 'Should your resume include clickable links to GitHub and Live Demo?', opts: ['Yes', 'No', 'Only phone number', 'Only address'], a: 0 },
    ],
  },
  141: {
    title: 'JavaScript & React Deep-Dive Interview Questions',
    language: 'javascript',
    overview: 'Master top frontend interview topics: Closures, Event Loop (microtasks vs macrotasks), `this` binding, Virtual DOM reconciliation, useEffect pitfalls, and React state/performance.',
    tamilNotesMarkdown: `### 1. JS & React Interview Deep-Dive
- **JS Core:** Hoisting & TDZ, Closures, Event Loop order (Sync -> Microtask \`Promise\` -> Macrotask \`setTimeout\`), Debounce vs Throttle, Shallow vs Deep Copy.
- **React Core:** Key reconciliation, Controlled vs Uncontrolled, \`useEffect\` cleanup, \`useMemo\` vs \`useCallback\`, Lifting State vs Context.`,
    keyTakeaways: [
      'Explain Event Loop execution order clearly: Call Stack -> Microtasks -> Macrotasks.',
      'Explain Closures with a practical example (counter, memoize, or debounce).',
      'Explain why stable unique keys matter in React reconciliation.',
      'Be ready to trace useEffect dependency bugs and stale closures.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Classic Event Loop Interview Trace',
        language: 'javascript',
        code: `console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');\n// Output: A, D, C, B`,
        expectedOutput: 'A\nD\nC\nB',
        explanation: 'Sync (A, D) -> Microtask (C) -> Macrotask (B).',
      },
      {
        title: 'Program 2: Debounce from Scratch (Interview Favorite)',
        language: 'javascript',
        code: `function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\nconsole.log(typeof debounce);`,
        expectedOutput: 'function',
        explanation: 'Combines closures, rest args, and clearTimeout.',
      },
    ],
    quiz: [
      { q: 'What is the output order of: sync A, setTimeout B, Promise.then C, sync D?', opts: ['A, B, C, D', 'A, D, B, C', 'A, D, C, B', 'C, A, D, B'], a: 2 },
      { q: 'What is the Temporal Dead Zone (TDZ) in JavaScript?', opts: ['Period between entering block scope and let/const initialization where access throws ReferenceError', 'A timezone', 'A React hook', 'A CSS bug'], a: 0 },
      { q: 'What is the difference between debounce and throttle?', opts: ['Debounce waits until activity pauses; throttle runs at most once per interval', 'Same thing', 'Throttle is only for CSS', 'Debounce is async only'], a: 0 },
      { q: 'Why does React warn against mutating state directly?', opts: ['Object reference stays identical so React may skip re-rendering', 'Syntax error', 'Deletes DOM', 'Slows network'], a: 0 },
      { q: 'When does a stale closure occur in useEffect?', opts: ['When an effect reads state/props omitted from its dependency array', 'When CSS is missing', 'When array is empty', 'On 404'], a: 0 },
    ],
  },
  142: {
    title: 'Node, Express, MongoDB & System Design Interview Prep',
    language: 'javascript',
    overview: 'Prepare for backend & system design interviews: Node Event Loop, Middleware execution, JWT vs Sessions, SQL vs NoSQL, Indexing, Caching, Rate Limiting, and scaling a URL shortener / LMS.',
    tamilNotesMarkdown: `### 1. Backend & System Design Interview Prep
- **Topics:** Express Middleware flow, Access+Refresh JWT rotation, 401 vs 403, SQL vs NoSQL trade-offs, Compound Indexes, Redis Cache-Aside, Horizontal Scaling (Stateless API + Load Balancer + Managed DB).`,
    keyTakeaways: [
      'Articulate JWT stateless auth vs stateful sessions and why Refresh Token rotation matters.',
      'Explain how DB indexes and Redis Cache-Aside scale read-heavy workloads.',
      'Structure System Design answers: Requirements -> Capacity -> API/Schema -> Bottlenecks & Caching.',
      'Contrast SQL (ACID, joins) vs NoSQL (flexible docs, horizontal sharding).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: System Design 4-Step Framework',
        language: 'javascript',
        code: `const designSteps = ['1. Clarify Requirements', '2. Core API & DB Schema', '3. High-Level Architecture', '4. Scale (Indexes, Redis, CDN, Rate Limit)'];\nconsole.log(designSteps.join(' -> '));`,
        expectedOutput: '1. Clarify Requirements -> 2. Core API & DB Schema -> 3. High-Level Architecture -> 4. Scale',
        explanation: 'Keeps 30-minute system design interviews structured.',
      },
      {
        title: 'Program 2: Stateless API Scaling Principle',
        language: 'javascript',
        code: `console.log('Keep auth & cache external (JWT + Redis + DB) so any API instance can handle any request.');`,
        expectedOutput: 'Keep auth & cache external (JWT + Redis + DB) so any API instance can handle any request.',
        explanation: 'Core rule for horizontal scaling behind a load balancer.',
      },
    ],
    quiz: [
      { q: 'Why must horizontally scaled Express servers avoid storing session state in local RAM?', opts: ['Subsequent requests routed to another instance won’t see that RAM state', 'RAM is read-only', 'Node forbids objects', 'Breaks JSON'], a: 0 },
      { q: 'What is the first step in a System Design interview?', opts: ['Pick CSS framework', 'Clarify functional & non-functional requirements', 'Write HTML', 'Buy domain'], a: 1 },
      { q: 'How do you speed up a slow read endpoint with 100k DB rows?', opts: ['Add appropriate DB index + pagination + Redis caching', 'Remove auth', 'Use console.log', 'Increase font size'], a: 0 },
      { q: 'What is the difference between 401 and 403 HTTP status codes?', opts: ['401 = unauthenticated; 403 = authenticated but forbidden', 'Same thing', '403 = not found', '401 = server crash'], a: 0 },
      { q: 'When is PostgreSQL/SQL preferred over MongoDB?', opts: ['Complex multi-table relational transactions (payments, ledgers, enrollments)', 'Unstructured logs only', 'Static images', 'CSS'], a: 0 },
    ],
  },
  143: {
    title: 'Coding Challenge Practice & Live Debugging Drills',
    language: 'javascript',
    overview: 'Sharpen problem-solving under interview pressure: frequency maps (O(n)), two-pointer patterns, deduplication, and live debugging of broken React/Express snippets.',
    tamilNotesMarkdown: `### 1. Coding Challenges & Live Debugging
- **DSA Patterns:** Hash Map / \`Map\` (\`O(n)\`), Two Pointers, Sliding Window, Set deduplication.
- **Live Debugging:** \`useEffect\` infinite loop, missing \`await\`, CORS credentials mismatch, \`req.body\` undefined (\`express.json()\`) ஆகியவற்றை விரைவாகக் கண்டறிதல்!`,
    keyTakeaways: [
      'Use Set and Map for O(n) lookup/deduplication instead of nested O(n^2) loops.',
      'Think aloud: state brute-force first, then optimize time/space complexity.',
      'Test edge cases (empty array, single item, negative numbers) before declaring done.',
      'In live debugging, read the exact error message and inspect Network/Console first.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Two-Sum in O(n) with Map',
        language: 'javascript',
        code: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\nconsole.log(twoSum([2, 7, 11, 15], 9));`,
        expectedOutput: '[0, 1]',
        explanation: 'Classic O(n) time / O(n) space hash map solution.',
      },
      {
        title: 'Program 2: Frequency Counter with Map',
        language: 'javascript',
        code: `function charFreq(str) {\n  const freq = {};\n  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;\n  return freq;\n}\nconsole.log(charFreq('mern'));`,
        expectedOutput: '{ m: 1, e: 1, r: 1, n: 1 }',
        explanation: 'Foundation for anagram and duplicate problems.',
      },
    ],
    quiz: [
      { q: 'What is the time complexity of Two-Sum using a Map/hash table?', opts: ['O(n^2)', 'O(n)', 'O(log n)', 'O(2^n)'], a: 1 },
      { q: 'Which JS built-in removes duplicate primitive values from an array in one line?', opts: ['[...new Set(arr)]', 'arr.sort()', 'arr.join()', 'Object.keys(arr)'], a: 0 },
      { q: 'If req.body is undefined in an Express POST handler, what is usually missing?', opts: ['app.use(express.json())', 'helmet()', 'morgan()', 'cors()'], a: 0 },
      { q: 'What should you do first when debugging a failing API call in the browser?', opts: ['Guess randomly', 'Check DevTools Network tab status & response body', 'Reinstall OS', 'Delete CSS'], a: 1 },
      { q: 'Why state edge cases before coding in an interview?', opts: ['Shows structured engineering discipline and avoids off-by-one bugs', 'Wastes time', 'Required by Node', 'Avoids Big-O'], a: 0 },
    ],
  },
  144: {
    title: 'Final Mock Interviews, Course Graduation & Next Steps',
    language: 'markdown',
    overview: 'Complete the 6-Month MERN Stack Program: full mock technical + behavioral interview, final portfolio/capstone sign-off, certification, and a 90-day post-graduation job-hunt & open-source roadmap.',
    tamilNotesMarkdown: `### 1. Graduation & Next 90-Day Career Roadmap!
- **வாழ்த்துகள்!** 144 நாட்கள் — HTML5/CSS3 -> JavaScript -> React/TypeScript/Next.js -> Node/Express/PostgreSQL/MongoDB -> Redis/Docker/CI/Cloud/AI அனைத்தையும் முடித்துவிட்டீர்கள்!
- **Next 90 Days:** 1) வாரம் 2 mock interviews + 5 coding problems, 2) Capstone-ஐ தொடர்ந்து மேம்படுத்துதல், 3) Targeted job applications + networking on LinkedIn!`,
    keyTakeaways: [
      'Combine strong fundamentals (JS, React, Node, DB) with deployed proof-of-work projects.',
      'Practice STAR behavioral stories (Situation, Task, Action, Result) from your Capstone.',
      'Keep shipping small improvements to your GitHub projects every week after graduation.',
      'Apply consistently with tailored resumes and live demo links.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: STAR Behavioral Story Template',
        language: 'markdown',
        code: `- **Situation:** Vercel deployment failed with 500 FUNCTION_INVOCATION_FAILED.\n- **Task:** Diagnose and restore live production API.\n- **Action:** Isolated EROFS /uploads mkdir, lazy-loaded pptxgenjs, fixed Prisma adapter .lean().\n- **Result:** 100% live endpoints restored with automated smoke verification.`,
        expectedOutput: 'Compelling real-world debugging story for interviews.',
        explanation: 'Turns real engineering challenges into standout interview answers.',
      },
      {
        title: 'Program 2: Graduation Milestone Celebration',
        language: 'javascript',
        code: `const completedDays = 144;\nconsole.log(\`Graduated MSR 6-Month Full Stack MERN Program (\${completedDays}/\${completedDays} Days Complete)!\`);`,
        expectedOutput: 'Graduated MSR 6-Month Full Stack MERN Program (144/144 Days Complete)!',
        explanation: 'Marks completion of the full 24-week curriculum.',
      },
    ],
    quiz: [
      { q: 'What does the STAR method stand for in behavioral interviews?', opts: ['Start, Test, Act, Run', 'Situation, Task, Action, Result', 'State, Type, Array, Return', 'Server, Token, Auth, Route'], a: 1 },
      { q: 'What is the strongest proof of skill when applying for Full Stack roles?', opts: ['Live deployed apps + clean GitHub repos + ability to explain trade-offs', 'Unverified claims', 'Empty GitHub', 'Broken links'], a: 0 },
      { q: 'How should you keep momentum in the 90 days after graduation?', opts: ['Stop coding completely', 'Keep building, practicing coding drills, and applying with live demos', 'Delete portfolio', 'Ignore feedback'], a: 1 },
      { q: 'When asked "What was the hardest bug you fixed?", what makes a great answer?', opts: ['How you systematically diagnosed root cause, fixed it, and verified it', '"I never get bugs"', '"I just restarted"', '"CSS was hard"'], a: 0 },
      { q: 'How many total days and weeks are in the MSR Full Stack MERN Program?', opts: ['30 days / 4 weeks', '100 days / 16 weeks', '144 days / 24 weeks', '365 days / 52 weeks'], a: 2 },
    ],
  },
};
