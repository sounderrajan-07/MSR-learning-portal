export const MONTH5_DAYS = {
  97: {
    title: 'Redis Fundamentals: In-Memory Caching & TTL Patterns',
    language: 'javascript',
    overview: 'Accelerate read-heavy APIs using Redis in-memory key-value caching, Cache-Aside pattern (get -> miss -> DB -> set with EX TTL), and JSON serialization.',
    tamilNotesMarkdown: `### 1. Redis Caching & TTL Patterns
- **Redis என்றால் என்ன?** Disk-ஐ விடப் பல மடங்கு வேகமான **In-Memory Key-Value Store**.
- **Cache-Aside Pattern:** 1) Redis-இல் \`get(key)\` பார் -> 2) இருந்தால் (Cache Hit) உடனே கொடு -> 3) இல்லையென்றால் (Cache Miss) DB-இலிருந்து எடுத்து \`set(key, val, 'EX', 60)\` என **TTL (Time-To-Live)** உடன் சேமி!`,
    keyTakeaways: [
      'Redis stores data in RAM for sub-millisecond read/write latency.',
      'Always set an expiration TTL (EX seconds) on cached keys to avoid stale memory bloat.',
      'Cache-Aside reads Redis first, falls back to DB on cache miss, and populates Redis.',
      'Serialize objects with JSON.stringify() and parse with JSON.parse().',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Cache-Aside Helper Function',
        language: 'javascript',
        code: `async function getOrSetCache(cache, key, ttlSec, fetcher) {\n  const hit = await cache.get(key);\n  if (hit) return JSON.parse(hit);\n  const fresh = await fetcher();\n  await cache.set(key, JSON.stringify(fresh), { EX: ttlSec });\n  return fresh;\n}\nconsole.log(typeof getOrSetCache);`,
        expectedOutput: 'function',
        explanation: 'Reusable Cache-Aside wrapper with automatic TTL expiration.',
      },
      {
        title: 'Program 2: Namespaced Cache Keys',
        language: 'javascript',
        code: `const courseKey = (slug) => \`msr:course:\${slug}:v1\`;\nconsole.log(courseKey('mern-stack'));`,
        expectedOutput: 'msr:course:mern-stack:v1',
        explanation: 'Versioned key naming prevents collisions and eases cache busting.',
      },
    ],
    quiz: [
      { q: 'Where does Redis primarily store active data?', opts: ['Hard disk only', 'In-memory (RAM)', 'Browser localStorage', 'CSS'], a: 1 },
      { q: 'What does TTL stand for in caching?', opts: ['Total Table Length', 'Time-To-Live', 'Token Transfer Layer', 'Type To Load'], a: 1 },
      { q: 'What happens on a Cache Miss in Cache-Aside?', opts: ['Return 404', 'Fetch from DB, cache with TTL, and return data', 'Restart server', 'Delete key'], a: 1 },
      { q: 'Why always attach an EX TTL to cached API responses?', opts: ['Prevents unbounded RAM growth and stale data', 'Required by JSON', 'Encrypts data', 'Faster CSS'], a: 0 },
      { q: 'Which format stores JS objects in Redis strings?', opts: ['JSON.stringify', 'BSON only', 'CSV', 'XML'], a: 0 },
    ],
  },
  98: {
    title: 'Redis Rate Limiting & Cache Invalidation Strategies',
    language: 'javascript',
    overview: 'Build distributed sliding/fixed-window rate limiters in Redis (INCR + EXPIRE) across multiple server instances and invalidate stale caches cleanly on writes.',
    tamilNotesMarkdown: `### 1. Redis Rate Limiting & Cache Invalidation
- **Distributed Rate Limit:** Memory-based rate limiter பல servers-இல் வேலை செய்யாது; Redis \`INCR\` + \`EXPIRE\` அனைத்து instances-க்கும் பொதுவான counter தரும்!
- **Cache Invalidation:** Admin ஒரு course-ஐ update செய்யும்போது \`await redis.del('msr:courses:catalog')\` செய்து பழைய cache-ஐ நீக்க வேண்டும்.`,
    keyTakeaways: [
      'In-memory rate limiters fail across horizontal server instances; Redis centralizes counters.',
      'Use atomic INCR + EXPIRE in Redis for fixed-window rate limiting.',
      'Invalidate (del) affected cache keys whenever POST/PATCH/DELETE mutates DB data.',
      'Degrade gracefully if Redis is temporarily unreachable rather than crashing the API.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Redis Fixed-Window Rate Limiter Logic',
        language: 'javascript',
        code: `async function checkRateLimit(redis, ip, limit = 60, windowSec = 60) {\n  const key = \`rl:\${ip}\`;\n  const count = await redis.incr(key);\n  if (count === 1) await redis.expire(key, windowSec);\n  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };\n}\nconsole.log(typeof checkRateLimit);`,
        expectedOutput: 'function',
        explanation: 'Atomic Redis counter with first-hit window expiration.',
      },
      {
        title: 'Program 2: Write-Through Cache Invalidation',
        language: 'javascript',
        code: `// After Admin updates a course:\n// await Promise.all([redis.del('msr:catalog'), redis.del(\`msr:course:\${id}\`)]);\nconsole.log('Invalidate related keys on DB mutation');`,
        expectedOutput: 'Invalidate related keys on DB mutation',
        explanation: 'Keeps cached reads consistent after writes.',
      },
    ],
    quiz: [
      { q: 'Why use Redis instead of local JS memory for rate limiting in production?', opts: ['Works across multiple serverless/container instances', 'Free CSS', 'No TTL needed', 'Replaces JWT'], a: 0 },
      { q: 'Which Redis command atomically increments a counter by 1?', opts: ['ADD', 'INCR', 'PLUS', 'COUNT'], a: 1 },
      { q: 'What should happen to cached catalog data when an Admin edits a course?', opts: ['Wait 30 days', 'Invalidate (DEL) the stale cache key immediately', 'Delete DB', 'Restart Node'], a: 1 },
      { q: 'What HTTP status code does rate limiting return?', opts: ['401', '403', '429 Too Many Requests', '500'], a: 2 },
      { q: 'How should an app behave if the Redis cache server goes down briefly?', opts: ['Crash entire site', 'Log warning and fall back to DB gracefully', 'Delete users', 'Return 404'], a: 1 },
    ],
  },
  99: {
    title: 'Real-Time Web with Socket.io (Rooms, Events, Chat/Alerts)',
    language: 'javascript',
    overview: 'Enable bi-directional real-time communication with Socket.io: connection lifecycle, emit/on events, rooms (socket.join(roomId)), broadcasting, and JWT socket handshake auth.',
    tamilNotesMarkdown: `### 1. Real-Time Web with Socket.io
- **HTTP vs WebSockets:** HTTP-இல் Client கேட்டால் மட்டுமே Server பதில் தரும். WebSocket/Socket.io-இல் Server நேரடியாக Client-க்கு live updates (Chat, Notifications) அனுப்பும்!
- **Rooms:** \`socket.join('course-101')\` மற்றும் \`io.to('course-101').emit('new_doubt', data)\` மூலம் குறிப்பிட்ட குழுவிற்கு மட்டும் அனுப்பலாம்.`,
    keyTakeaways: [
      'Socket.io provides persistent bidirectional events with automatic reconnection and fallbacks.',
      'Use socket.join(room) and io.to(room).emit(...) to scope messages to specific chats/courses.',
      'Authenticate Socket.io connections via io.use() handshake token verification.',
      'Clean up socket listeners on React component unmount (return () => socket.off(...)).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Socket.io Room Join & Broadcast',
        language: 'javascript',
        code: `// io.on('connection', (socket) => {\n//   socket.on('join_course', (courseId) => socket.join(\`course:\${courseId}\`));\n//   socket.on('send_msg', ({ courseId, text }) => {\n//     io.to(\`course:\${courseId}\`).emit('new_msg', { text, at: Date.now() });\n//   });\n// });\nconsole.log('Socket.io room broadcast pattern');`,
        expectedOutput: 'Socket.io room broadcast pattern',
        explanation: 'Scopes real-time chat messages to specific course rooms.',
      },
      {
        title: 'Program 2: React Socket Listener Cleanup',
        language: 'jsx',
        code: `// useEffect(() => {\n//   const onNotify = (n) => setAlerts(prev => [n, ...prev]);\n//   socket.on('notification', onNotify);\n//   return () => socket.off('notification', onNotify);\n// }, []);`,
        expectedOutput: 'Prevents duplicate event listeners across React re-renders.',
        explanation: 'Always pair socket.on with socket.off in useEffect cleanup.',
      },
    ],
    quiz: [
      { q: 'How do you send a Socket.io event only to users in room "batch-1"?', opts: ['io.emit()', 'io.to("batch-1").emit()', 'socket.broadcastAll()', 'res.send()'], a: 1 },
      { q: 'Why call socket.off() in React useEffect cleanup?', opts: ['Prevents duplicate handlers and memory leaks on remount', 'Closes MongoDB', 'Clears cookies', 'Stops Vite'], a: 0 },
      { q: 'Where should JWT verification happen for Socket.io connections?', opts: ['In CSS', 'In io.use() handshake middleware', 'In localStorage', 'Never'], a: 1 },
      { q: 'What is the difference between socket.emit and io.emit?', opts: ['socket.emit sends to that single socket; io.emit broadcasts to all connected sockets', 'No difference', 'io.emit is client-only', 'socket.emit is HTTP'], a: 0 },
      { q: 'What problem do WebSockets solve compared to HTTP polling?', opts: ['Eliminates repeated polling overhead with instant server push', 'Replaces HTML', 'Compresses PNGs', 'Encrypts passwords'], a: 0 },
    ],
  },
  100: {
    title: 'Unit & Integration Testing with Jest / Vitest & Supertest',
    language: 'javascript',
    overview: 'Write fast unit tests for pure services and HTTP integration tests against Express apps using Vitest/Jest + Supertest without binding a live network port.',
    tamilNotesMarkdown: `### 1. Automated Testing (Vitest/Jest & Supertest)
- **Unit Test:** ஒரு pure function-ஐ (எ.கா. \`calculateGrade()\`) தனியாக test செய்தல்.
- **Integration Test (Supertest):** \`request(app).get('/api/v1/health')\` மூலம் Express routes, middleware, validation மற்றும் status codes-ஐத் தானியங்கியாகச் சரிபார்த்தல்!`,
    keyTakeaways: [
      'Unit tests verify isolated pure functions; integration tests verify full HTTP route pipelines.',
      'Supertest tests Express app instances directly without calling app.listen().',
      'Follow Arrange -> Act -> Assert structure for readable tests.',
      'Test both happy paths (200/201) and failure/security paths (400, 401, 403, 404).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Pure Function Unit Test (Node Test Runner)',
        language: 'javascript',
        code: `import assert from 'node:assert/strict';\nconst calcPct = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 100));\nassert.equal(calcPct(3, 12), 25);\nassert.equal(calcPct(0, 0), 0);\nconsole.log('Unit assertions passed!');`,
        expectedOutput: 'Unit assertions passed!',
        explanation: 'Verifies normal and zero-division edge cases.',
      },
      {
        title: 'Program 2: Supertest Express Health Check',
        language: 'javascript',
        code: `// import request from 'supertest';\n// const res = await request(app).get('/api/v1/health');\n// expect(res.status).toBe(200); expect(res.body.success).toBe(true);`,
        expectedOutput: 'Asserts HTTP 200 and JSON payload without binding a port.',
        explanation: 'Standard Express integration test pattern.',
      },
    ],
    quiz: [
      { q: 'What does Supertest allow you to test?', opts: ['CSS grid', 'Express HTTP endpoints directly against the app object', 'MongoDB Compass UI', 'Docker builds'], a: 1 },
      { q: 'What are the 3 phases of a clean unit test?', opts: ['Start, Run, Stop', 'Arrange, Act, Assert', 'Build, Push, Deploy', 'GET, POST, PUT'], a: 1 },
      { q: 'Why test 401 and 403 error cases alongside 200 OK?', opts: ['Verifies auth and RBAC security rules actually block unauthorized access', 'Required by HTML', 'Makes CSS smaller', 'Avoids npm'], a: 0 },
      { q: 'What does a unit test isolate?', opts: ['Full browser + DB', 'A single function or module', 'DNS server', 'Vercel CDN'], a: 1 },
      { q: 'Which assertion checks zero-division edge cases?', opts: ['calcPct(0, 0) === 0', 'calcPct(5, 10)', 'Only strings', 'None'], a: 0 },
    ],
  },
  101: {
    title: 'Testing React Components with React Testing Library',
    language: 'jsx',
    overview: 'Test React UI behavior from the user perspective with React Testing Library (render, screen.getByRole, userEvent, waitFor), avoiding brittle implementation-detail tests.',
    tamilNotesMarkdown: `### 1. React Testing Library (RTL)
- **User-Centric Testing:** Internal state names-ஐச் சோதிக்காமல், user பார்க்கும் text, button role (\`screen.getByRole('button', { name: /sign in/i })\`) மற்றும் click behavior-ஐச் சோதியுங்கள்!`,
    keyTakeaways: [
      'Query elements the way users find them: getByRole, getByLabelText, getByText.',
      'Use @testing-library/user-event to simulate realistic typing and clicking.',
      'Use findBy* or waitFor() when asserting async UI updates after mocked API calls.',
      'Mock network calls at the boundary (MSW or vi.mock) rather than testing real external APIs.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: RTL Button Click Test',
        language: 'jsx',
        code: `// render(<Counter />);\n// await userEvent.click(screen.getByRole('button', { name: /clicks/i }));\n// expect(screen.getByText(/clicks: 1/i)).toBeInTheDocument();`,
        expectedOutput: 'Verifies rendered text updates after simulated user click.',
        explanation: 'Tests observable behavior rather than internal state.',
      },
      {
        title: 'Program 2: Async Loading -> Data Assertion',
        language: 'jsx',
        code: `// expect(await screen.findByText('MERN Stack')).toBeInTheDocument();`,
        expectedOutput: 'Waits for async course title to appear in DOM.',
        explanation: 'findBy* combines getBy* with waitFor automatically.',
      },
    ],
    quiz: [
      { q: 'Which RTL query is most accessible and recommended first?', opts: ['getByTestId', 'getByRole', 'container.querySelector', 'getByClass'], a: 1 },
      { q: 'Which RTL query variant waits asynchronously for an element to appear?', opts: ['getByText', 'queryByText', 'findByText', 'allByText'], a: 2 },
      { q: 'Which query returns null instead of throwing when asserting an element is NOT present?', opts: ['getByText', 'queryByText', 'findByText', 'expectByText'], a: 1 },
      { q: 'Why prefer userEvent.click() over fireEvent.click()?', opts: ['Simulates full real browser focus/pointer/keyboard interactions', 'Shorter import', 'Runs on DB', 'Avoids JSX'], a: 0 },
      { q: 'What should React component tests avoid testing?', opts: ['User-visible text and interactions', 'Private internal state variable names', 'Form validation errors', 'Disabled buttons'], a: 1 },
    ],
  },
  102: {
    title: 'Lab: Adding Redis + Automated Tests to an Express API',
    language: 'javascript',
    overview: 'Complete P15 & P16: integrate Redis caching + cache invalidation into an Express API and write an automated Supertest integration test suite covering auth, caching, and CRUD.',
    tamilNotesMarkdown: `### 1. Lab (P15 & P16): Redis Caching + Automated Tests
- **Integration:** Catalog GET -> Redis Cache-Aside -> Admin POST/PATCH -> Cache DEL -> Supertest suite verifying 200/201/401/403 + cache hit/miss!`,
    keyTakeaways: [
      'Combine Redis Cache-Aside with automatic invalidation on write endpoints.',
      'Mock or run an in-memory Redis/DB in automated test suites for deterministic CI runs.',
      'Verify HTTP status codes, JSON shapes, and auth guards in Supertest.',
      'Measure response time improvement between Cache Miss and Cache Hit.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Cache Hit Header Diagnostic',
        language: 'javascript',
        code: `// res.setHeader('X-Cache', cacheHit ? 'HIT' : 'MISS');\nconsole.log('Setting X-Cache header simplifies verifying Redis hits in tests and DevTools.');`,
        expectedOutput: 'Setting X-Cache header simplifies verifying Redis hits in tests and DevTools.',
        explanation: 'Makes cache behavior observable in integration tests.',
      },
      {
        title: 'Program 2: Test Isolation Reset Hook',
        language: 'javascript',
        code: `// beforeEach(async () => { await Model.deleteMany({}); });`,
        expectedOutput: 'Ensures each test starts with a clean deterministic state.',
        explanation: 'Prevents order-dependent flaky tests.',
      },
    ],
    quiz: [
      { q: 'How can integration tests easily verify whether a route served from cache or DB?', opts: ['Check X-Cache: HIT / MISS response header or spy on DB call', 'Check CSS', 'Check font size', 'Reload browser'], a: 0 },
      { q: 'Why reset test data in beforeEach / afterEach?', opts: ['Prevents tests from interfering with each other', 'Makes DB bigger', 'Disables JWT', 'Required by CORS'], a: 0 },
      { q: 'What happens if Redis is mocked or unavailable in CI?', opts: ['Tests/API should still handle or mock cache cleanly', 'Delete repo', 'Skip auth', 'Hardcode passwords'], a: 0 },
      { q: 'Which command runs Node’s built-in test runner?', opts: ['node --test', 'node --serve', 'npm build', 'npx vite'], a: 0 },
      { q: 'When should cache invalidation happen?', opts: ['On every GET', 'After successful POST/PATCH/DELETE DB writes', 'Never', 'On 404'], a: 1 },
    ],
  },
  103: {
    title: 'Why TypeScript? Static Types, Interfaces & Type Inference',
    language: 'typescript',
    overview: 'Catch bugs at compile time with TypeScript: primitive annotations, type inference, interfaces vs type aliases, optional properties (?), and strict null checks.',
    tamilNotesMarkdown: `### 1. TypeScript Basics
- **ஏன் TypeScript?** JS-இல் runtime-இல் வரும் \`Cannot read properties of undefined\` போன்ற பிழைகளை code எழுதும்போதே (compile time) பிடித்துவிடும்!
- **Interface & Type:** \`interface User { id: string; name: string; bio?: string; }\` — \`?\` optional property-ஐக் குறிக்கும்.`,
    keyTakeaways: [
      'TypeScript adds static type checking on top of JavaScript and compiles away at runtime.',
      'Let TypeScript infer obvious variable types; annotate function parameters and return types.',
      'Use interface for extendable object contracts and type for unions/intersections.',
      'Enable "strict": true in tsconfig.json for maximum safety.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Typed User Interface & Function',
        language: 'typescript',
        code: `interface Student {\n  id: string;\n  name: string;\n  xp: number;\n  bio?: string;\n}\nfunction formatBadge(s: Student): string {\n  return \`\${s.name} (\${s.xp} XP)\`;\n}`,
        expectedOutput: 'Compile-time checked Student contract and return type.',
        explanation: 'Prevents typos like s.nmae before code ever runs.',
      },
      {
        title: 'Program 2: Explicit Array & Record Types',
        language: 'typescript',
        code: `const tags: string[] = ['TS', 'React'];\nconst scores: Record<string, number> = { quiz1: 95, quiz2: 88 };`,
        expectedOutput: 'Typed array and dictionary map.',
        explanation: 'Uses Record<K, V> utility for key-value maps.',
      },
    ],
    quiz: [
      { q: 'When does TypeScript check types?', opts: ['Only in the browser at runtime', 'At compile / build time before execution', 'Only in MongoDB', 'Never'], a: 1 },
      { q: 'What does bio?: string mean in an interface?', opts: ['bio is required', 'bio is optional (string | undefined)', 'bio is a number', 'bio is readonly'], a: 1 },
      { q: 'Does TypeScript exist in the final compiled JS sent to browsers?', opts: ['Yes, as runtime classes', 'No, type annotations are erased at compile time', 'Only interfaces remain', 'Only in CSS'], a: 1 },
      { q: 'Which tsconfig option enables strict null/undefined checks and strict mode?', opts: ['"strict": true', '"allowJs": true', '"noEmit": false', '"watch": true'], a: 0 },
      { q: 'Why avoid using the any type everywhere?', opts: ['any disables type checking and hides bugs', 'any is slower at runtime', 'any breaks CSS', 'any is deprecated syntax'], a: 0 },
    ],
  },
  104: {
    title: 'Union Types, Generics, Utility Types & tsconfig.json',
    language: 'typescript',
    overview: 'Model exact states with Union & Discriminated Union types, write reusable Generic functions (<T>), and leverage Partial<T>, Pick<T>, Omit<T>, and Record<K, V>.',
    tamilNotesMarkdown: `### 1. Unions, Generics & Utility Types
- **Union Types:** \`type Role = 'student' | 'mentor' | 'admin';\` — இந்த 3 மதிப்புகள் தவிர வேறு எதுவும் அனுப்ப முடியாது!
- **Generics (\`<T>\`):** \`function wrapApi<T>(data: T): { success: true; data: T }\` — எந்த data type-க்கும் type-safe-ஆக வேலை செய்யும்.
- **Utility Types:** \`Partial<User>\`, \`Pick<User, 'id' | 'name'>\`, \`Omit<User, 'passwordHash'>\`.`,
    keyTakeaways: [
      'Union types ("student" | "admin") restrict values to exact valid states.',
      'Generics (<T>) preserve type information across reusable wrappers like ApiResponse<T>.',
      'Use Partial<T>, Pick<T, K>, and Omit<T, K> to derive DTO types without duplication.',
      'Use unknown instead of any for untrusted inputs and narrow with typeof/Zod.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Generic ApiResponse<T> Wrapper',
        language: 'typescript',
        code: `interface ApiResponse<T> { success: boolean; data: T; }\nfunction ok<T>(data: T): ApiResponse<T> { return { success: true, data }; }`,
        expectedOutput: 'Preserves exact type of data inside ApiResponse<T>.',
        explanation: 'Reusable generic API envelope type.',
      },
      {
        title: 'Program 2: Safe PublicUser via Omit',
        language: 'typescript',
        code: `interface UserDoc { id: string; email: string; passwordHash: string; }\ntype PublicUser = Omit<UserDoc, 'passwordHash'>;`,
        expectedOutput: 'PublicUser excludes passwordHash at type level.',
        explanation: 'Uses built-in Omit utility type.',
      },
    ],
    quiz: [
      { q: 'Which utility type makes all properties of T optional (useful for PATCH bodies)?', opts: ['Required<T>', 'Partial<T>', 'Readonly<T>', 'Omit<T, K>'], a: 1 },
      { q: 'Which utility type removes passwordHash from User?', opts: ['Pick<User, "passwordHash">', 'Omit<User, "passwordHash">', 'Partial<User>', 'Record<string, User>'], a: 1 },
      { q: 'What is a safer alternative to any for unknown JSON payloads?', opts: ['void', 'never', 'unknown', 'object'], a: 2 },
      { q: 'What does <T> represent in function identity<T>(val: T): T?', opts: ['A template literal', 'A Generic type parameter', 'A JSX tag', 'A tuple'], a: 1 },
      { q: 'What is type Status = "loading" | "success" | "error" called?', opts: ['Intersection type', 'String literal Union type', 'Enum class', 'Mapped type'], a: 1 },
    ],
  },
  105: {
    title: 'Typing React Components, Props, Events & Hooks',
    language: 'tsx',
    overview: 'Write type-safe .tsx React components: typed props interfaces, ReactNode children, typed useState<T | null>, useRef<HTMLInputElement>, and form/click event handlers.',
    tamilNotesMarkdown: `### 1. TypeScript in React (\`.tsx\`)
- **Props Interface:** \`interface ButtonProps { label: string; onClick: () => void; children?: React.ReactNode; }\`.
- **Hooks Typing:** \`const [user, setUser] = useState<User | null>(null);\` மற்றும் \`const inputRef = useRef<HTMLInputElement>(null);\`.
- **Events:** \`React.ChangeEvent<HTMLInputElement>\`, \`React.FormEvent<HTMLFormElement>\`.`,
    keyTakeaways: [
      'Type component props with interfaces and use React.ReactNode for children.',
      'Explicitly parameterize useState<User | null>(null) when initial state is null or empty array.',
      'Type DOM refs like useRef<HTMLInputElement>(null).',
      'Use React.FormEvent and React.ChangeEvent<HTMLInputElement> for form handlers.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Typed React Card & Form Event',
        language: 'tsx',
        code: `import React, { useState } from 'react';\ninterface CardProps { title: string; children: React.ReactNode; }\nexport function Card({ title, children }: CardProps) {\n  const [val, setVal] = useState<string>('');\n  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setVal(e.target.value);\n  return <div><h3>{title}</h3><input value={val} onChange={onChange} />{children}</div>;\n}`,
        expectedOutput: 'Fully type-checked React component and input handler.',
        explanation: 'Covers props, ReactNode, useState, and ChangeEvent.',
      },
      {
        title: 'Program 2: Typed Input Ref',
        language: 'tsx',
        code: `// const inputRef = useRef<HTMLInputElement>(null);\n// inputRef.current?.focus();`,
        expectedOutput: 'Autocompletes HTMLInputElement methods safely.',
        explanation: 'Prevents null-ref type errors.',
      },
    ],
    quiz: [
      { q: 'Which TypeScript type best describes React children prop?', opts: ['string', 'React.ReactNode', 'HTMLElement', 'JSX.Tag'], a: 1 },
      { q: 'How do you type useState when initial value is null and later becomes a User?', opts: ['useState(null)', 'useState<User | null>(null)', 'useState<User>(null)', 'useState<any>()'], a: 1 },
      { q: 'What type is e in onChange={(e) => ...} on an <input>?', opts: ['React.MouseEvent', 'React.ChangeEvent<HTMLInputElement>', 'React.FormEvent', 'EventTarget'], a: 1 },
      { q: 'How should a DOM ref to an <input> be typed?', opts: ['useRef<string>(null)', 'useRef<HTMLInputElement>(null)', 'useRef<HTMLElement[]>()', 'useRef<any>()'], a: 1 },
      { q: 'What file extension is required for React components using TypeScript + JSX?', opts: ['.ts', '.jsx', '.tsx', '.mjs'], a: 2 },
    ],
  },
  106: {
    title: 'Typing Express Request/Response & Mongoose Models',
    language: 'typescript',
    overview: 'Type Express route handlers (Request, Response, NextFunction), extend Request with req.user via module augmentation, and type Mongoose/Prisma database models cleanly.',
    tamilNotesMarkdown: `### 1. Typing Express & Database Models
- **Express Types:** \`import type { Request, Response, NextFunction } from 'express';\`.
- **\`req.user\` Augmentation:** \`declare global { namespace Express { interface Request { user?: AuthUser; } } }\` மூலம் அனைத்து routes-இலும் \`req.user\` autocomplete கிடைக்கும்!`,
    keyTakeaways: [
      'Import Request, Response, NextFunction from express for controller signatures.',
      'Extend Express.Request via TypeScript declaration merging to type req.user.',
      'Use Typed Request<Params, ResBody, ReqBody, Query> generics when needed.',
      'Infer runtime-validated request body types directly from Zod via z.infer<typeof schema>.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Inferring Express Body Type from Zod',
        language: 'typescript',
        code: `import { z } from 'zod';\nconst loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });\ntype LoginBody = z.infer<typeof loginSchema>;`,
        expectedOutput: 'Zero duplication: runtime Zod validator and compile-time TS type stay in sync.',
        explanation: 'Uses z.infer to derive LoginBody automatically.',
      },
      {
        title: 'Program 2: Typed Express Health Handler',
        language: 'typescript',
        code: `// import type { Request, Response } from 'express';\n// export const health = (_req: Request, res: Response) => res.json({ ok: true });`,
        expectedOutput: 'Type-safe Express route handler.',
        explanation: 'Checks res.json and req properties at compile time.',
      },
    ],
    quiz: [
      { q: 'How do you derive a TypeScript type automatically from a Zod schema?', opts: ['z.type(schema)', 'z.infer<typeof schema>', 'typeof schema', 'schema.toTS()'], a: 1 },
      { q: 'How do you add req.user to Express Request across an entire TS backend?', opts: ['Modify node_modules', 'TypeScript module augmentation on Express.Request', 'Use any everywhere', 'Edit package.json'], a: 1 },
      { q: 'Which package provides TypeScript types for Express?', opts: ['@types/express', 'express-ts', 'ts-express-types', 'types-node'], a: 0 },
      { q: 'What is the benefit of Prisma Client with TypeScript?', opts: ['Generates full type-safe DB query and model types automatically', 'Replaces PostgreSQL', 'Adds CSS', 'Skips migrations'], a: 0 },
      { q: 'Which TS import keyword avoids emitting unused type-only imports at runtime?', opts: ['import type { Request }', 'require type', 'const type', 'export default'], a: 0 },
    ],
  },
  107: {
    title: 'Migrating a JS Module to TypeScript Safely',
    language: 'typescript',
    overview: 'Adopt TypeScript incrementally in an existing JavaScript codebase using allowJs: true, renaming leaf utility files first, replacing JSDoc/any with strict types, and verifying tsc --noEmit.',
    tamilNotesMarkdown: `### 1. JS -> TS Incremental Migration
- **படிப்படியான மாற்றம்:** ஒரே நாளில் 100 files மாற்ற வேண்டாம்!
- **Steps:** 1) \`tsconfig.json\` (\`allowJs: true\`), 2) Leaf utilities (\`utils/\`, \`schemas/\`) முதலில் \`.ts\` ஆக்குதல், 3) \`tsc --noEmit\` சரிபார்த்தல், 4) \`strict: true\` இயக்குதல்.`,
    keyTakeaways: [
      'Enable allowJs: true in tsconfig.json to migrate file-by-file without breaking the build.',
      'Migrate dependency-free leaf modules (utils, types, Zod schemas) before controllers/pages.',
      'Run npx tsc --noEmit in CI to catch type regressions.',
      'Replace temporary any annotations with concrete interfaces or unknown.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Incremental Migration tsconfig.json',
        language: 'json',
        code: `{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "NodeNext",\n    "allowJs": true,\n    "strict": true,\n    "noEmit": true\n  }\n}`,
        expectedOutput: 'Allows mixed .js and .ts files while enforcing strict checking on .ts files.',
        explanation: 'Safe starting configuration for incremental JS-to-TS migration.',
      },
      {
        title: 'Program 2: Migrating a Pure Formatter Helper',
        language: 'typescript',
        code: `export function formatINR(amount: number): string {\n  return \`Rs.\${amount.toLocaleString('en-IN')}\`;\n}`,
        expectedOutput: 'Leaf helper migrated cleanly from .js to .ts.',
        explanation: 'Zero external dependencies; ideal first migration target.',
      },
    ],
    quiz: [
      { q: 'Which tsconfig option lets .js and .ts files coexist during migration?', opts: ['"allowJs": true', '"strict": false', '"skipLibCheck": false', '"jsx": "none"'], a: 0 },
      { q: 'Which files should be migrated to TypeScript FIRST?', opts: ['Root App.jsx', 'Leaf utility functions and data types with fewest dependencies', 'node_modules', 'CSS files'], a: 1 },
      { q: 'What does tsc --noEmit do?', opts: ['Deletes JS files', 'Type-checks the project without writing output files', 'Runs Vite dev', 'Deploys to Vercel'], a: 1 },
      { q: 'Why avoid leaving "any" throughout migrated files?', opts: ['Defeats the purpose of TypeScript safety', 'Breaks npm', 'Slows CSS', 'Disables Git'], a: 0 },
      { q: 'Which tool validates runtime data that TypeScript compile-time types cannot check?', opts: ['Zod', 'Prettier', 'Helmet', 'Morgan'], a: 0 },
    ],
  },
  108: {
    title: 'Mini Project Lab: TypeScript Migration of React + Express',
    language: 'typescript',
    overview: 'Complete P17: migrate a React + Express Task/Course module end-to-end to TypeScript with shared API DTO types, strict tsc --noEmit passing, and typed hooks/controllers.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P17): Full-Stack TypeScript Migration
- **Deliverable:** Shared \`ApiResponse<T>\` & entity interfaces, typed Express routes/controllers, typed React components/hooks, மற்றும் \`tsc --noEmit\` zero errors!`,
    keyTakeaways: [
      'Share entity interfaces between Express responses and React Axios calls.',
      'Ensure both client and server pass tsc --noEmit with zero errors.',
      'Combine Zod runtime validation with z.infer compile-time types.',
      'Verify full build (npm run build) succeeds after migration.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Shared Full-Stack Task DTO',
        language: 'typescript',
        code: `export interface TaskDTO {\n  id: string;\n  title: string;\n  completed: boolean;\n  priority: 'low' | 'medium' | 'high';\n}`,
        expectedOutput: 'Shared contract guaranteeing frontend and backend field alignment.',
        explanation: 'Eliminates field-name mismatches across the network boundary.',
      },
      {
        title: 'Program 2: Typed Axios Fetch Helper',
        language: 'typescript',
        code: `// async function fetchTasks(): Promise<TaskDTO[]> {\n//   const res = await api.get<{ data: TaskDTO[] }>('/tasks');\n//   return res.data.data;\n// }`,
        expectedOutput: 'Returns strongly typed TaskDTO[] to React components.',
        explanation: 'Provides end-to-end IDE autocomplete from DB to JSX.',
      },
    ],
    quiz: [
      { q: 'What is the biggest benefit of sharing DTO interfaces between Express and React?', opts: ['Catches API payload mismatches at compile time', 'Reduces CSS size', 'Replaces database', 'Auto-hosts on Vercel'], a: 0 },
      { q: 'Which command verifies there are zero TypeScript errors before merging?', opts: ['npx tsc --noEmit', 'npm test --skip', 'git status', 'node -v'], a: 0 },
      { q: 'Does TypeScript replace the need for Zod validation on Express req.body?', opts: ['Yes', 'No, TS types vanish at runtime so Zod is still needed for untrusted HTTP input', 'Only in GET', 'Only in React'], a: 1 },
      { q: 'What should priority: "low" | "medium" | "high" prevent?', opts: ['Passing invalid typos like "urgent"', 'Rendering JSX', 'Using arrays', 'Storing JSON'], a: 0 },
      { q: 'What must pass before deploying a TS Vite app?', opts: ['tsc && vite build', 'Only vite dev', 'Only git push', 'CSS lint only'], a: 0 },
    ],
  },
  109: {
    title: 'SSR, SSG & CSR Concepts + Next.js App Router Setup',
    language: 'typescript',
    overview: 'Compare Client-Side Rendering (CSR), Server-Side Rendering (SSR), and Static Site Generation (SSG) for SEO and performance, and scaffold a Next.js App Router project.',
    tamilNotesMarkdown: `### 1. CSR vs SSR vs SSG + Next.js App Router
- **CSR (Vite React):** Browser empty HTML வாங்கி JS download ஆன பின் render செய்யும் (Dashboards-க்குச் சிறந்தது).
- **SSR (Server-Side Rendering):** ஒவ்வொரு request-க்கும் Server HTML தயாரித்து அனுப்பும் (Dynamic SEO pages).
- **SSG (Static Site Generation):** Build time-லேயே HTML தயாராகும் (Blogs, Landing pages — அதிவேகம்!).
- **Next.js App Router:** \`app/page.tsx\`, \`app/layout.tsx\`.`,
    keyTakeaways: [
      'CSR renders in the browser (great for interactive dashboards); SSR/SSG pre-render HTML on the server for SEO and fast FCP.',
      'SSG generates static HTML at build time; SSR renders fresh HTML per request.',
      'Next.js App Router uses the app/ directory with page.tsx and layout.tsx conventions.',
      'Every folder inside app/ with a page.tsx automatically becomes a public route.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Next.js App Router Home Page (app/page.tsx)',
        language: 'tsx',
        code: `export default function HomePage() {\n  return (\n    <main className="p-8">\n      <h1 className="text-3xl font-bold">MSR Next.js App Router</h1>\n    </main>\n  );\n}`,
        expectedOutput: 'Server-rendered home page at route "/".',
        explanation: 'Default Server Component in Next.js App Router.',
      },
      {
        title: 'Program 2: Rendering Strategy Decision Table',
        language: 'javascript',
        code: `const strategies = { marketingBlog: 'SSG', liveStockTicker: 'SSR', privateAdminDashboard: 'CSR' };\nconsole.log(strategies);`,
        expectedOutput: "{ marketingBlog: 'SSG', liveStockTicker: 'SSR', privateAdminDashboard: 'CSR' }",
        explanation: 'Matches rendering mode to SEO and freshness requirements.',
      },
    ],
    quiz: [
      { q: 'Which rendering strategy pre-builds HTML at deploy/build time for maximum speed & SEO?', opts: ['CSR', 'SSG', 'Polling', 'WebSockets'], a: 1 },
      { q: 'Which rendering strategy is standard for a Vite-only React SPA?', opts: ['SSR', 'SSG', 'CSR (Client-Side Rendering)', 'ISR'], a: 2 },
      { q: 'In Next.js App Router, which filename makes a folder’s route publicly accessible?', opts: ['index.html', 'page.tsx', 'route.css', 'component.js'], a: 1 },
      { q: 'Why is SSR/SSG better than CSR for public blogs and e-commerce product pages?', opts: ['Search crawlers and social previews receive complete HTML immediately', 'No CSS needed', 'Avoids Node.js', 'Free database'], a: 0 },
      { q: 'Which file wraps shared UI across child pages in Next.js App Router?', opts: ['wrapper.js', 'layout.tsx', 'app.css', 'router.json'], a: 1 },
    ],
  },
  110: {
    title: 'File-Based Routing, Layouts, Loading & Error Boundaries',
    language: 'tsx',
    overview: 'Master Next.js App Router special files: nested layout.tsx, dynamic [id]/page.tsx, loading.tsx (React Suspense streaming), error.tsx, and not-found.tsx.',
    tamilNotesMarkdown: `### 1. Next.js File-Based Routing & Special Files
- **Special Files inside \`app/\`:**
  - \`layout.tsx\` — Persistent shared shell
  - \`page.tsx\` — Route UI
  - \`loading.tsx\` — Automatic Suspense loading skeleton!
  - \`error.tsx\` — Route-level Error Boundary (\`'use client'\` அவசியம்)
  - \`[slug]/page.tsx\` — Dynamic route parameter.`,
    keyTakeaways: [
      'Dynamic segments use bracket folders like app/courses/[slug]/page.tsx.',
      'loading.tsx wraps page.tsx in React Suspense automatically for instant streaming skeletons.',
      'error.tsx must be a Client Component ("use client") and receives { error, reset }.',
      'Use next/link <Link> for client-side prefetched navigation between Next.js pages.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Dynamic Course Route (app/courses/[slug]/page.tsx)',
        language: 'tsx',
        code: `export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  return <h1>Course: {slug}</h1>;\n}`,
        expectedOutput: 'Renders dynamic course slug from URL.',
        explanation: 'Next.js 15+ async params convention in Server Components.',
      },
      {
        title: 'Program 2: Route Error Boundary (error.tsx)',
        language: 'tsx',
        code: `'use client';\nexport default function Error({ error, reset }: { error: Error; reset: () => void }) {\n  return <button onClick={reset}>Retry ({error.message})</button>;\n}`,
        expectedOutput: 'Recovers failed route segments without crashing the entire app.',
        explanation: 'Route-scoped Error Boundary with reset().',
      },
    ],
    quiz: [
      { q: 'Which special file creates an automatic Suspense loading UI for a Next.js route?', opts: ['spinner.tsx', 'loading.tsx', 'wait.tsx', 'skeleton.css'], a: 1 },
      { q: 'Which directive is required at the top of error.tsx in Next.js App Router?', opts: ["'use server'", "'use client'", "'use strict'", "'use cache'"], a: 1 },
      { q: 'How do you create a dynamic route for /blog/:slug in App Router?', opts: ['app/blog/:slug/page.tsx', 'app/blog/[slug]/page.tsx', 'app/blog/{slug}/page.tsx', 'app/blog/*'], a: 1 },
      { q: 'What happens to layout.tsx when navigating between sibling child routes?', opts: ['Remounts completely', 'Stays mounted and preserves state', 'Deletes CSS', 'Reloads page'], a: 1 },
      { q: 'Which file handles 404s triggered by calling notFound()?', opts: ['404.css', 'not-found.tsx', 'missing.ts', 'error.json'], a: 1 },
    ],
  },
  111: {
    title: "Server Components vs Client Components ('use client')",
    language: 'tsx',
    overview: 'Understand React Server Components (RSC) in Next.js: zero client JS bundle overhead, direct DB/secret access on the server, and when to opt into Client Components with "use client".',
    tamilNotesMarkdown: `### 1. Server Components vs Client Components
- **Server Components (Default):** Browser-க்கு JS அனுப்பாது! நேரடியாக DB query அல்லது secret env படிக்கலாம். ஆனால் \`useState\`, \`onClick\` பயன்படுத்த முடியாது.
- **Client Components (\`'use client'\`):** Interactive UI (\`useState\`, \`useEffect\`, \`onClick\`, browser APIs) தேவைப்படும் சிறிய leaf components-க்கு மட்டும் \`'use client'\` போடுங்கள்!`,
    keyTakeaways: [
      'App Router components are Server Components by default, shipping zero JS for non-interactive UI.',
      'Add "use client" only to interactive leaf components needing useState, useEffect, or onClick.',
      'Server Components can directly await DB queries and read server-only env secrets.',
      'Never import server-only secrets into "use client" components.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Interactive Client Counter Leaf',
        language: 'tsx',
        code: `'use client';\nimport { useState } from 'react';\nexport function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(l => l + 1)}>Likes: {likes}</button>;\n}`,
        expectedOutput: 'Interactive button isolated as a small Client Component.',
        explanation: 'Keeps parent Server Components free of client JS.',
      },
      {
        title: 'Program 2: Server Component Passing Data to Client Leaf',
        language: 'tsx',
        code: `// Server Component fetches courses and passes serializable props down to <CourseFilterClient courses={courses} />`,
        expectedOutput: 'Combines fast server data fetching with interactive client filtering.',
        explanation: 'Recommended RSC composition boundary.',
      },
    ],
    quiz: [
      { q: 'What is the default component type in Next.js App Router?', opts: ['Client Component', 'Server Component', 'Web Worker', 'Static HTML only'], a: 1 },
      { q: 'When MUST you add "use client" at the top of a file?', opts: ['When fetching data on the server', 'When using useState, useEffect, or onClick handlers', 'When rendering plain HTML', 'When reading process.env.DATABASE_URL'], a: 1 },
      { q: 'What is a key performance benefit of Server Components?', opts: ['Their component code is not included in the browser JS bundle', 'They disable CSS', 'They skip HTML', 'They run in localStorage'], a: 0 },
      { q: 'Can a Server Component pass non-serializable functions directly as props to a Client Component?', opts: ['Yes always', 'No (except Server Actions); props must be serializable', 'Only arrays', 'Only booleans'], a: 1 },
      { q: 'Where should "use client" boundaries be placed?', opts: ['At root layout.tsx always', 'As deep/narrowly on interactive leaf components as possible', 'In package.json', 'In CSS'], a: 1 },
    ],
  },
  112: {
    title: 'Route Handlers (API Routes) & Server Actions',
    language: 'typescript',
    overview: 'Build backend REST endpoints inside Next.js with app/api/.../route.ts (GET, POST) and handle form mutations directly with "use server" Server Actions + revalidatePath().',
    tamilNotesMarkdown: `### 1. Next.js Route Handlers & Server Actions
- **Route Handlers (\`app/api/health/route.ts\`):** \`export async function GET() { return NextResponse.json({ ok: true }); }\`.
- **Server Actions (\`'use server'\`):** Form submit ஆகும்போது தனி API endpoint எழுதாமலேயே server function இயங்கி \`revalidatePath('/todos')\` மூலம் UI-ஐப் புதுப்பிக்கும்!`,
    keyTakeaways: [
      'Route Handlers live in app/api/<path>/route.ts and export named HTTP methods (GET, POST, etc.).',
      'Server Actions ("use server") run securely on the server when invoked by forms or Client Components.',
      'Always validate inputs (Zod) and check auth inside Server Actions — they are public HTTP endpoints under the hood.',
      'Call revalidatePath() after mutations to refresh cached Server Component data.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Next.js Route Handler (route.ts)',
        language: 'typescript',
        code: `// app/api/health/route.ts\nexport async function GET() {\n  return Response.json({ ok: true, timestamp: Date.now() });\n}`,
        expectedOutput: 'Responds with JSON 200 OK at /api/health.',
        explanation: 'Uses Web standard Response.json() inside Next.js Route Handler.',
      },
      {
        title: 'Program 2: Server Action Pattern',
        language: 'typescript',
        code: `// 'use server';\n// export async function createTodo(formData: FormData) {\n//   const title = String(formData.get('title') || '').trim();\n//   if (!title) return { error: 'Title required' };\n//   // save to DB, then revalidatePath('/todos');\n// }`,
        expectedOutput: 'Validates FormData on server and revalidates cached route.',
        explanation: 'Clean progressive-enhancement mutation pattern.',
      },
    ],
    quiz: [
      { q: 'Which file name defines an API endpoint in Next.js App Router?', opts: ['api.ts', 'route.ts', 'page.tsx', 'endpoint.js'], a: 1 },
      { q: 'Do Server Actions ("use server") still need auth and Zod validation?', opts: ['No, they are hidden', 'Yes, they can be invoked externally like any POST endpoint', 'Only in dev', 'Only for GET'], a: 1 },
      { q: 'Which function refreshes Server Component cache after a Server Action mutates DB?', opts: ['window.reload()', 'revalidatePath()', 'setState()', 'useEffect()'], a: 1 },
      { q: 'Which HTTP method name is exported from route.ts to handle GET requests?', opts: ['onGet', 'GET', 'handleGet', 'default'], a: 1 },
      { q: 'What argument does a form action Server Action receive automatically?', opts: ['FormData', 'HTMLFormElement', 'JSON string', 'Cookie jar'], a: 0 },
    ],
  },
  113: {
    title: 'SEO, Metadata API, Image Optimization & Middleware',
    language: 'typescript',
    overview: 'Optimize Next.js apps for search engines and Core Web Vitals using static/dynamic generateMetadata(), next/image, next/font, and edge middleware.ts.',
    tamilNotesMarkdown: `### 1. Next.js SEO, \`next/image\` & Middleware
- **Metadata API:** \`export const metadata = { title: '...', description: '...' }\` அல்லது dynamic pages-க்கு \`generateMetadata()\`.
- **\`next/image\`:** Images-ஐத் தானாக WebP/AVIF format-க்கு மாற்றி lazy-load & CLS prevention செய்யும்!
- **\`middleware.ts\`:** Page render ஆவதற்கு முன்பே auth cookie check / redirect செய்ய உதவும்.`,
    keyTakeaways: [
      'Use static metadata or async generateMetadata() for dynamic per-page SEO title/OpenGraph tags.',
      'Use <Image /> from next/image to auto-optimize WebP/AVIF sizes and prevent layout shift.',
      'Use next/font to self-host Google Fonts with zero layout shift.',
      'middleware.ts runs before matched requests for lightweight redirects or header checks.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Dynamic SEO Metadata Function',
        language: 'typescript',
        code: `export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  return { title: \`\${slug} | MSR Portal\`, description: \`Learn \${slug} step by step.\` };\n}`,
        expectedOutput: 'Generates unique <title> and <meta description> per dynamic route.',
        explanation: 'Improves Google indexing and social share previews.',
      },
      {
        title: 'Program 2: Next.js Middleware Matcher',
        language: 'typescript',
        code: `export const config = { matcher: ['/student/:path*', '/admin/:path*'] };`,
        expectedOutput: 'Runs edge middleware only on protected dashboard routes.',
        explanation: 'Avoids running auth checks on static assets.',
      },
    ],
    quiz: [
      { q: 'Which Next.js function generates dynamic <title> and <meta> tags per URL?', opts: ['useHead()', 'generateMetadata()', 'setSEO()', 'metaProps()'], a: 1 },
      { q: 'What problem does next/image solve automatically?', opts: ['Database joins', 'Responsive sizing, WebP/AVIF conversion, and CLS prevention', 'JWT signing', 'Routing'], a: 1 },
      { q: 'Where must middleware.ts be placed in a Next.js project?', opts: ['Inside app/api/', 'At project root (or src/ root)', 'Inside public/', 'Inside components/'], a: 1 },
      { q: 'Why configure config.matcher in middleware.ts?', opts: ['Restricts middleware to specific routes instead of running on static assets', 'Enables TypeScript', 'Adds Tailwind', 'Starts DB'], a: 0 },
      { q: 'Which Next.js module self-hosts fonts without FOUT/layout shift?', opts: ['next/font', 'next/css', 'next/style', 'next/text'], a: 0 },
    ],
  },
  114: {
    title: 'Mini Project Lab: Next.js Full-Stack App',
    language: 'tsx',
    overview: 'Build P18: a full-stack Next.js App Router application (DevBlog / Course Showcase) combining Server Components, dynamic [slug] SEO metadata, Route Handlers / Server Actions, and Tailwind CSS.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P18): Next.js Full-Stack App
- **Features:** SSG/SSR Home & \`[slug]\` detail pages with \`generateMetadata\`, \`loading.tsx\` skeletons, Server Action form + Zod validation, and \`next/image\`.`,
    keyTakeaways: [
      'Combine Server Components for fast SEO rendering with small Client Components for interactivity.',
      'Add loading.tsx and error.tsx for resilient user experience.',
      'Verify production build with npm run build (next build) to catch static/dynamic issues.',
      'Deploy seamlessly to Vercel with zero extra config.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Production Build Verification Script',
        language: 'json',
        code: `{\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build",\n    "start": "next start"\n  }\n}`,
        expectedOutput: 'Standard Next.js dev, build, and production start scripts.',
        explanation: 'next build verifies all routes, metadata, and TypeScript types.',
      },
      {
        title: 'Program 2: Revalidating List After Mutation',
        language: 'typescript',
        code: `// await db.post.create({ data }); revalidatePath('/posts');`,
        expectedOutput: 'Updates cached /posts page immediately after creation.',
        explanation: 'Keeps Next.js App Router cache fresh.',
      },
    ],
    quiz: [
      { q: 'Which command verifies Next.js SSR/SSG routes and TypeScript before deploy?', opts: ['next dev', 'next build', 'next clean', 'next lint-only'], a: 1 },
      { q: 'Why isolate interactive search/like buttons into Client Components?', opts: ['Keeps initial JS bundle tiny while preserving interactivity', 'Required by CSS', 'Disables SSR', 'Avoids HTML'], a: 0 },
      { q: 'What gives each blog post page a unique browser title for Google?', opts: ['generateMetadata()', 'loading.tsx', 'error.tsx', 'useRef()'], a: 0 },
      { q: 'What does revalidatePath("/posts") do?', opts: ['Purges cached data for /posts so fresh DB rows render', 'Deletes /posts', 'Restarts Node', 'Clears cookies'], a: 0 },
      { q: 'Where do Next.js API Route Handlers live?', opts: ['app/api/**/route.ts', 'public/api/', 'styles/api.css', 'components/route.tsx'], a: 0 },
    ],
  },
  115: {
    title: 'Docker Fundamentals: Containers, Images & Dockerfile',
    language: 'dockerfile',
    overview: 'Eliminate "works on my machine" issues with Docker: Images vs Containers, writing layered Dockerfiles, multi-stage builds, .dockerignore, and exposing ports.',
    tamilNotesMarkdown: `### 1. Docker Fundamentals
- **Image vs Container:** Image = Class / Blueprint (Read-only template). Container = Running Instance of an Image!
- **Layer Caching:** \`Dockerfile\`-இல் முதலில் \`package*.json\` copy செய்து \`npm ci\` run செய்தால், code மாறும்போது \`node_modules\` மீண்டும் install ஆகாது (வேகம் கூடும்!).
- **\`.dockerignore\`:** \`node_modules\`, \`.env\`, \`.git\` ஆகியவற்றை image-க்குள் போகாமல் தடுக்கும்.`,
    keyTakeaways: [
      'Copy package*.json and run npm ci BEFORE copying source code to maximize Docker layer caching.',
      'Always include a .dockerignore excluding node_modules, .env, .git, and dist.',
      'Use slim/alpine base images (node:20-alpine) and non-root USER in production.',
      'Never bake .env secrets into a Docker image; pass them at runtime.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Production Node.js Dockerfile',
        language: 'dockerfile',
        code: `FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 5000\nCMD ["node", "server.js"]`,
        expectedOutput: 'Lean Alpine Node container image with cached dependencies.',
        explanation: 'Follows Docker layer caching and --omit=dev best practices.',
      },
      {
        title: 'Program 2: Essential .dockerignore',
        language: 'text',
        code: `node_modules\n.env\n.git\ndist`,
        expectedOutput: 'Keeps build context small and prevents leaking .env secrets into images.',
        explanation: 'Mandatory companion file for every Dockerfile.',
      },
    ],
    quiz: [
      { q: 'Why COPY package*.json and RUN npm ci BEFORE COPY . . in a Dockerfile?', opts: ['Caches installed dependencies unless package.json changes', 'Required by Linux', 'Smaller .env', 'Faster CSS'], a: 0 },
      { q: 'Which file prevents node_modules and .env from entering the Docker build context?', opts: ['.gitignore', '.dockerignore', 'package.json', 'compose.yml'], a: 1 },
      { q: 'What is the difference between a Docker Image and a Container?', opts: ['Image is a read-only template; Container is a running instance', 'Same thing', 'Container is stored on GitHub', 'Image runs SQL'], a: 0 },
      { q: 'Should .env secrets be COPY-ed into a production Docker image?', opts: ['Yes', 'No, pass env vars at runtime', 'Only JWT secret', 'Only DB URL'], a: 1 },
      { q: 'Which base tag produces the smallest Node.js image?', opts: ['node:20', 'node:20-alpine', 'ubuntu:latest', 'node:full'], a: 1 },
    ],
  },
  116: {
    title: 'Multi-Container MERN Stack with docker-compose.yml',
    language: 'yaml',
    overview: 'Orchestrate Frontend, Backend API, Database (PostgreSQL/MongoDB), and Redis together in one command using Docker Compose services, networks, volumes, and healthchecks.',
    tamilNotesMarkdown: `### 1. Docker Compose Multi-Container Stack
- **\`docker compose up --build\`:** Client, Server, Database, Redis அனைத்தையும் ஒரே கட்டளையில் இணைத்து இயக்கும்!
- **Service DNS:** Compose network-க்குள் \`localhost\`-க்குப் பதிலாக service பெயரையே (எ.கா. \`postgres:5432\` அல்லது \`redis:6379\`) hostname-ஆகப் பயன்படுத்த வேண்டும்!
- **Volumes:** Container அழிந்தாலும் DB data அழியாமல் இருக்க named \`volumes\` அவசியம்.`,
    keyTakeaways: [
      'Inside Docker Compose, containers reach each other by service name (e.g. db:5432), not localhost.',
      'Persist database data across container restarts using named Docker volumes.',
      'Use depends_on with healthchecks so backend waits until DB is ready.',
      'Run docker compose up -d --build to start and docker compose down to stop.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: MERN + Postgres + Redis Compose Snippet',
        language: 'yaml',
        code: `services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: devpassword\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n  api:\n    build: ./server\n    ports:\n      - "5000:5000"\n    depends_on:\n      - db\nvolumes:\n  pgdata:`,
        expectedOutput: 'Boots PostgreSQL with persistent volume + Node API.',
        explanation: 'Standard multi-service Compose topology.',
      },
      {
        title: 'Program 2: Service-Name Connection String',
        language: 'text',
        code: `DATABASE_URL=postgresql://postgres:devpassword@db:5432/postgres\nREDIS_URL=redis://redis:6379`,
        expectedOutput: 'Connects API container to db and redis containers via Compose DNS.',
        explanation: 'Replaces localhost with Compose service names.',
      },
    ],
    quiz: [
      { q: 'Why does localhost:5432 fail from inside an API container trying to reach a DB container?', opts: ['localhost refers to the API container itself; use the DB service name (e.g. db:5432)', 'Postgres blocks Docker', 'Port 5432 is HTTP', 'Needs sudo'], a: 0 },
      { q: 'What preserves database records when a container is stopped and recreated?', opts: ['Named Docker volumes', 'ENV variables', 'EXPOSE', 'CMD'], a: 0 },
      { q: 'Which command builds and starts all services in docker-compose.yml?', opts: ['docker run all', 'docker compose up --build', 'docker init', 'npm compose'], a: 1 },
      { q: 'What does depends_on configure?', opts: ['Startup dependency order between services', 'CSS styles', 'Git branches', 'JWT expiry'], a: 0 },
      { q: 'Which command stops and removes Compose containers without deleting named volumes?', opts: ['docker compose down', 'docker compose down -v', 'docker rm -f', 'docker prune -a'], a: 0 },
    ],
  },
  117: {
    title: 'GitHub Actions CI/CD: Automated Lint, Test & Build',
    language: 'yaml',
    overview: 'Automate code quality gates on every pull request and push using GitHub Actions workflows (.github/workflows/ci.yml) for install, Prisma/TS check, tests, and Vite build.',
    tamilNotesMarkdown: `### 1. GitHub Actions CI/CD
- **CI (Continuous Integration):** \`main\` branch-க்கு push அல்லது PR வரும்போதெல்லாம் தானாகவே \`npm ci\`, \`tsc --noEmit\`, tests, மற்றும் \`npm run build\` இயங்கி pass ஆனால் மட்டுமே merge அனுமதிக்கும்!
- **File Location:** \`.github/workflows/ci.yml\`.`,
    keyTakeaways: [
      'Store CI workflows as YAML files in .github/workflows/.',
      'Use actions/checkout@v4, actions/setup-node@v4 with npm caching, and npm ci.',
      'Run lint, typecheck, automated tests, and production build on every PR.',
      'Store deployment tokens safely in GitHub Repository Secrets, never in YAML.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Minimal Node + React GitHub Actions Workflow',
        language: 'yaml',
        code: `name: CI\non: [push, pull_request]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: cd client && npm ci && npm run build\n      - run: cd server && npm ci && npm test`,
        expectedOutput: 'Runs client build and server tests automatically on every commit.',
        explanation: 'Clean starter CI pipeline for MERN monorepos.',
      },
      {
        title: 'Program 2: Accessing GitHub Secrets Safely',
        language: 'yaml',
        code: `# env:\n#   DATABASE_URL: \${{ secrets.DATABASE_URL }}`,
        expectedOutput: 'Injects encrypted repo secrets into CI runner without exposing them in logs.',
        explanation: 'Standard secrets pattern in GitHub Actions.',
      },
    ],
    quiz: [
      { q: 'Where must GitHub Actions workflow YAML files live?', opts: ['.github/workflows/', 'workflows/', 'server/ci/', '.git/hooks/'], a: 0 },
      { q: 'Why use npm ci instead of npm install in CI?', opts: ['Strictly installs exact versions from package-lock.json and is faster/deterministic', 'Skips dependencies', 'Runs Docker', 'Installs globally'], a: 0 },
      { q: 'Where should API keys used in CI be stored?', opts: ['Hardcoded in ci.yml', 'GitHub Repository Secrets', 'README.md', 'client/src/'], a: 1 },
      { q: 'Which event triggers CI on every pull request?', opts: ['on: [pull_request]', 'on: [issue]', 'on: [fork]', 'on: [star]'], a: 0 },
      { q: 'What is the main goal of Continuous Integration (CI)?', opts: ['Catch broken builds, lint errors, and failing tests before merging', 'Replace Git', 'Design UI', 'Delete branches'], a: 0 },
    ],
  },
  118: {
    title: 'Cloud Deployment (Render/Railway/Vercel + Atlas + Env)',
    language: 'json',
    overview: 'Deploy full-stack MERN/PostgreSQL apps to cloud platforms (Vercel, Render, Railway + Neon/Atlas), configure multi-service rewrites, CORS, serverless /tmp paths, and verify live smoke tests.',
    tamilNotesMarkdown: `### 1. Cloud Deployment Best Practices
- **Frontend + Backend Routing:** Vercel-இல் \`vercel.json\` மூலம் \`/api/(.*)\` -> \`server\`, \`/(.*)\` -> \`client\` (SPA fallback).
- **Serverless Gotchas:** Read-only filesystem (\`/tmp\` மட்டுமே writable), \`prisma generate\` during build, Neon/Atlas SSL connection string in Environment Variables, and CORS whitelist!`,
    keyTakeaways: [
      'Configure SPA fallback rewrites so direct URL refreshes on /login or /dashboard return index.html.',
      'Use /tmp for temporary file writes in serverless runtimes where the app directory is read-only.',
      'Run prisma generate during build and keep DATABASE_URL + JWT secrets in platform Env Vars.',
      'Always verify /api/v1/health, auth login, and browser DevTools Network tab post-deploy.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Vercel Multi-Service Routing Snippet',
        language: 'json',
        code: `{\n  "rewrites": [\n    { "source": "/api/(.*)", "destination": { "service": "server" } },\n    { "source": "/(.*)", "destination": { "service": "client" } }\n  ]\n}`,
        expectedOutput: 'Routes API traffic to Express and UI routes to Vite SPA.',
        explanation: 'Mirrors production MSR Learning Portal deployment.',
      },
      {
        title: 'Program 2: Post-Deploy Verification Checklist',
        language: 'javascript',
        code: `const checks = ['GET /api/v1/health -> 200', 'GET /login -> 200', 'POST /auth/login -> 200', 'CORS headers valid'];\nconsole.log(checks.join(' | '));`,
        expectedOutput: 'GET /api/v1/health -> 200 | GET /login -> 200 | POST /auth/login -> 200 | CORS headers valid',
        explanation: 'Essential production verification steps.',
      },
    ],
    quiz: [
      { q: 'Which directory is writable in Vercel Serverless Functions?', opts: ['./uploads', '/tmp', '/var/www', '/etc'], a: 1 },
      { q: 'Why do SPAs need a rewrite from /(.*) to /index.html?', opts: ['So refreshing nested routes like /student/dashboard does not 404', 'To speed up images', 'To hash passwords', 'To run Redis'], a: 0 },
      { q: 'Where should production DATABASE_URL and JWT secrets be configured?', opts: ['Committed in .env', 'In Vercel/Render Environment Variables dashboard', 'In index.html', 'In CSS'], a: 1 },
      { q: 'What does postinstall: "prisma generate" ensure during cloud builds?', opts: ['Prisma Client binary matches the cloud Linux runtime', 'Seeds 1000 users', 'Starts React', 'Deletes DB'], a: 0 },
      { q: 'Why test /api/v1/health immediately after deployment?', opts: ['Quickly confirms the API runtime boots cleanly', 'Clears cache', 'Uploads files', 'Styles navbar'], a: 0 },
    ],
  },
  119: {
    title: 'Integrating AI APIs (Gemini/OpenAI) Safely in Node/Express',
    language: 'javascript',
    overview: 'Call LLM APIs (Gemini/OpenAI) exclusively from backend Express routes so API keys stay secret, enforce rate limits, validate prompts, and parse structured JSON responses safely.',
    tamilNotesMarkdown: `### 1. AI API Integration (Backend-Only Security)
- **பொன்விதி:** \`GEMINI_API_KEY\` / \`OPENAI_API_KEY\`-ஐ **ஒருபோதும் React frontend-இல் வைக்கக் கூடாது**! Client -> Express \`/api/v1/ai/ask\` -> Gemini API என்ற வழியே பாதுகாப்பானது.
- **Cost Control:** User prompt length limit + Rate limiting + Token cap (\`maxOutputTokens\`).`,
    keyTakeaways: [
      'Never expose AI API keys in frontend Vite env vars (VITE_*); always proxy through Express.',
      'Apply rate limiting and max prompt length validation to control AI API costs.',
      'Sanitize and validate structured JSON outputs from LLMs before using them in code.',
      'Handle upstream AI timeouts and 429 quota errors gracefully with fallback messages.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Backend AI Prompt Guard',
        language: 'javascript',
        code: `function validatePrompt(prompt) {\n  const clean = String(prompt || '').trim();\n  if (!clean || clean.length > 2000) throw new Error('Prompt must be 1-2000 characters');\n  return clean;\n}\nconsole.log(validatePrompt('Explain React useEffect in Tamil'));`,
        expectedOutput: 'Explain React useEffect in Tamil',
        explanation: 'Caps prompt length before calling paid LLM endpoints.',
      },
      {
        title: 'Program 2: Safe JSON Extraction from LLM Text',
        language: 'javascript',
        code: `function safeParseAiJson(raw, fallback = null) {\n  try {\n    const stripped = raw.replace(/^\`\`\`json|\`\`\`$/g, '').trim();\n    return JSON.parse(stripped);\n  } catch { return fallback; }\n}\nconsole.log(safeParseAiJson('{"tip":"Use const"}'));`,
        expectedOutput: "{ tip: 'Use const' }",
        explanation: 'Resiliently parses LLM JSON responses wrapped in markdown fences.',
      },
    ],
    quiz: [
      { q: 'Why must GEMINI_API_KEY NEVER be stored in Vite client/.env as VITE_GEMINI_KEY?', opts: ['VITE_* variables are bundled into public browser JS where anyone can steal them', 'Vite rejects strings', 'Breaks CSS', 'Slows React'], a: 0 },
      { q: 'How do you protect an AI endpoint from abuse and runaway billing?', opts: ['Auth middleware + rate limiting + prompt length cap', 'No auth', 'Infinite retries', 'Client-side only'], a: 0 },
      { q: 'Why wrap AI JSON.parse() in try/catch?', opts: ['LLMs can occasionally return malformed JSON or markdown fences', 'Required by CSS', 'Faster DB', 'Prevents CORS'], a: 0 },
      { q: 'Where should the AI SDK / fetch call execute?', opts: ['In Express backend controller/service', 'In index.html', 'In CSS', 'In localStorage'], a: 0 },
      { q: 'What should happen if the upstream AI provider returns 429 or times out?', opts: ['Return a clean 503/429 friendly message instead of crashing the server', 'Expose API key', 'Drop database', 'Loop forever'], a: 0 },
    ],
  },
  120: {
    title: 'Month 5 Major Lab: Dockerized MERN + CI/CD + AI Endpoint',
    language: 'javascript',
    overview: 'Complete P19: package a full-stack TypeScript/MERN app with Docker + docker-compose.yml, GitHub Actions CI (lint, test, build), Redis caching, and a rate-limited Gemini AI study-helper endpoint.',
    tamilNotesMarkdown: `### 1. Month 5 Major Lab (P19): Docker + CI/CD + AI Endpoint
- **Stack:** Dockerized Client + Express API + DB + Redis, GitHub Actions CI workflow, Supertest integration tests, மற்றும் protected \`POST /api/v1/ai/explain\` endpoint.`,
    keyTakeaways: [
      'Unifies Month 5 skills: Redis, Testing, TypeScript, Docker Compose, CI/CD, and AI APIs.',
      'Verify docker compose up --build runs cleanly locally.',
      'Verify GitHub Actions CI passes all build and test steps.',
      'Verify AI endpoint requires JWT auth and hides API keys on the server.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Protected AI Route Chain',
        language: 'javascript',
        code: `// router.post('/ai/explain', protect, authLimiter, validateBody(promptSchema), explainTopic);`,
        expectedOutput: 'Secures AI endpoint with auth, rate limit, and Zod validation.',
        explanation: 'Production-ready middleware chain for AI routes.',
      },
      {
        title: 'Program 2: Healthcheck with Dependency Status',
        language: 'javascript',
        code: `const health = { ok: true, db: 'connected', cache: 'ready', uptimeSec: Math.round(process.uptime()) };\nconsole.log(health);`,
        expectedOutput: 'Reports API, DB, and cache readiness for Docker/cloud healthchecks.',
        explanation: 'Useful for container orchestrators and monitoring.',
      },
    ],
    quiz: [
      { q: 'Which layers protect an AI endpoint in P19?', opts: ['protect (JWT) + rateLimit + Zod prompt validation', 'No middleware', 'CORS * only', 'CSS only'], a: 0 },
      { q: 'What verifies code quality automatically on every GitHub push?', opts: ['GitHub Actions CI workflow', 'Manual email', 'localStorage', 'CSS'], a: 0 },
      { q: 'How do containers in docker-compose.yml communicate?', opts: ['Via service names on the Compose bridge network', 'Via localhost only', 'Via FTP', 'Via browser cookies'], a: 0 },
      { q: 'Why keep Dockerfile multi-stage or alpine-based?', opts: ['Smaller, faster, more secure production images', 'Adds more RAM usage', 'Breaks Node', 'Hides logs'], a: 0 },
      { q: 'What should happen on DB/Cache writes in P19?', opts: ['Invalidate stale Redis keys', 'Disable tests', 'Expose .env', 'Skip validation'], a: 0 },
    ],
  },
};
