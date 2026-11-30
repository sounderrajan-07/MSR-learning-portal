export const MONTH3_DAYS = {
  49: {
    title: 'React Hook Form: Uncontrolled Performance & Error Handling',
    language: 'jsx',
    overview: 'Build fast forms with minimal re-renders using React Hook Form (useForm, register, handleSubmit, formState.errors) and uncontrolled inputs.',
    tamilNotesMarkdown: `### 1. React Hook Form (RHF)
- **ஏன் RHF?** Controlled inputs-இல் ஒவ்வொரு keystroke-க்கும் component re-render ஆகும். RHF **uncontrolled \`ref\`** பயன்படுத்தி re-renders-ஐத் தவிர்க்கிறது.
- **Core API:** \`const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();\`.`,
    keyTakeaways: [
      'React Hook Form uses refs (uncontrolled inputs) to avoid re-rendering on every keystroke.',
      'register("fieldName", rules) wires inputs and validation rules cleanly.',
      'handleSubmit(onValid) prevents default submit and runs validation before calling onValid.',
      'Use formState.errors and isSubmitting to show inline errors and disable duplicate submits.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: RHF Login Form with Validation',
        language: 'jsx',
        code: `import { useForm } from 'react-hook-form';\nexport function LoginForm() {\n  const { register, handleSubmit, formState: { errors } } = useForm();\n  const onSubmit = (data) => console.log(data);\n  return (\n    <form onSubmit={handleSubmit(onSubmit)}>\n      <input {...register('email', { required: 'Email required' })} />\n      {errors.email && <span>{errors.email.message}</span>}\n    </form>\n  );\n}`,
        expectedOutput: 'Validates email on submit with zero keystroke re-renders.',
        explanation: 'Standard React Hook Form registration and error display.',
      },
      {
        title: 'Program 2: Disabling Submit While Pending',
        language: 'jsx',
        code: `<button disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Submit'}</button>`,
        expectedOutput: 'Prevents double form submission during async API calls.',
        explanation: 'Uses RHF built-in isSubmitting flag.',
      },
    ],
    quiz: [
      { q: 'How does React Hook Form minimize re-renders while typing?', opts: ['Uses Redux', 'Uses uncontrolled inputs with refs', 'Uses setTimeout', 'Uses localStorage'], a: 1 },
      { q: 'Which RHF function connects an input to the form?', opts: ['bind()', 'register()', 'connect()', 'watch()'], a: 1 },
      { q: 'Where are validation error messages stored in RHF?', opts: ['formState.errors', 'form.alerts', 'useEffect', 'window.errors'], a: 0 },
      { q: 'Which flag is true while an async onSubmit handler is running?', opts: ['isPending', 'isSubmitting', 'isBusy', 'isWaiting'], a: 1 },
      { q: 'What does handleSubmit(fn) do if validation fails?', opts: ['Calls fn with null', 'Does not call fn and populates errors', 'Reloads page', 'Clears inputs'], a: 1 },
    ],
  },
  50: {
    title: 'Schema Validation with Zod & zodResolver',
    language: 'javascript',
    overview: 'Define single-source-of-truth validation schemas with Zod (z.object, z.string().email(), z.coerce.number(), refine) and plug them into React Hook Form via zodResolver.',
    tamilNotesMarkdown: `### 1. Zod Schema Validation
- **Zod என்றால் என்ன?** TypeScript/JS-க்கான schema validation library. Frontend (RHF \`zodResolver\`) மற்றும் Backend (Express middleware) இரண்டிலும் ஒரே schema-வைப் பயன்படுத்தலாம்!
- **Coercion:** Form inputs string-ஆக வருவதால் எண்களுக்கு \`z.coerce.number().min(1)\` பயன்படுகிறது.`,
    keyTakeaways: [
      'Zod validates data shapes at runtime and infers TypeScript types automatically.',
      'Use zodResolver(schema) to connect Zod schemas directly to React Hook Form.',
      'Use z.coerce.number() for numeric HTML inputs that arrive as strings.',
      'Share Zod schemas between frontend forms and Express API validators.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: User Signup Zod Schema',
        language: 'javascript',
        code: `import { z } from 'zod';\nconst signupSchema = z.object({\n  name: z.string().min(2, 'Name too short'),\n  email: z.string().email('Invalid email'),\n  age: z.coerce.number().int().min(16),\n});\nconsole.log(signupSchema.safeParse({ name: 'Arun', email: 'a@b.com', age: '20' }).success);`,
        expectedOutput: 'true',
        explanation: 'Coerces "20" to number 20 and validates all fields safely.',
      },
      {
        title: 'Program 2: Password Confirm with .refine()',
        language: 'javascript',
        code: `const pwSchema = z.object({ pw: z.string().min(8), confirm: z.string() })\n  .refine(d => d.pw === d.confirm, { message: 'Passwords must match', path: ['confirm'] });`,
        expectedOutput: 'Attaches cross-field mismatch error to confirm field.',
        explanation: 'Uses Zod refine() for multi-field validation.',
      },
    ],
    quiz: [
      { q: 'Which Zod method parses without throwing an exception on invalid input?', opts: ['parse()', 'safeParse()', 'tryParse()', 'check()'], a: 1 },
      { q: 'Which helper converts numeric string inputs into numbers in Zod?', opts: ['z.toNumber()', 'z.coerce.number()', 'z.parseInt()', 'z.cast()'], a: 1 },
      { q: 'Which package bridges Zod with React Hook Form?', opts: ['@hookform/resolvers/zod', 'zod-form', 'react-zod', 'rhf-schema'], a: 0 },
      { q: 'Which Zod method implements cross-field rules like password === confirm?', opts: ['.check()', '.refine()', '.match()', '.where()'], a: 1 },
      { q: 'Can Zod schemas be reused in Express backend validation?', opts: ['Yes', 'No, browser only', 'Only with Redux', 'Only in SQL'], a: 0 },
    ],
  },
  51: {
    title: 'Lightweight Global State with Zustand',
    language: 'javascript',
    overview: 'Manage global client state (cart, UI modals, user prefs) with minimal boilerplate using Zustand create(), atomic selectors, and persist middleware.',
    tamilNotesMarkdown: `### 1. Zustand Global State
- **Provider தேவையில்லை:** Context API போல \`<Provider>\` wrap செய்ய வேண்டியதில்லை; \`create((set) => ({ ... }))\` மூலம் store உருவாக்கி எங்கிருந்தும் பயன்படுத்தலாம்.
- **Selector Optimization:** \`const count = useCartStore(s => s.items.length);\` — தேவையான slice மாறும்போது மட்டுமே component re-render ஆகும்.`,
    keyTakeaways: [
      'Zustand stores require no React <Provider> wrapper and minimal boilerplate.',
      'Select only the needed slice s => s.field to avoid unnecessary re-renders.',
      'Use persist middleware to sync Zustand state to localStorage effortlessly.',
      'Keep actions co-located inside the store via set((state) => ...).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Zustand Cart Store',
        language: 'javascript',
        code: `import { create } from 'zustand';\nexport const useCartStore = create((set) => ({\n  items: [],\n  addItem: (item) => set((s) => ({ items: [...s.items, item] })),\n  clear: () => set({ items: [] }),\n}));`,
        expectedOutput: 'Creates a reactive global cart store with addItem and clear actions.',
        explanation: 'Clean single-file Zustand store.',
      },
      {
        title: 'Program 2: Atomic Selector Usage',
        language: 'jsx',
        code: `const itemCount = useCartStore((state) => state.items.length);`,
        expectedOutput: 'Subscribes component only to items.length changes.',
        explanation: 'Prevents re-renders when unrelated store fields update.',
      },
    ],
    quiz: [
      { q: 'Does Zustand require wrapping <App /> in a <Provider>?', opts: ['Yes', 'No', 'Only in Next.js', 'Only with TypeScript'], a: 1 },
      { q: 'Why pass a selector s => s.count to a Zustand hook?', opts: ['Reduces unnecessary re-renders', 'Required syntax', 'Encrypts state', 'Saves to SQL'], a: 0 },
      { q: 'Which function inside create((set, get) => ...) updates state?', opts: ['dispatch', 'set', 'commit', 'emit'], a: 1 },
      { q: 'Which Zustand middleware saves state to localStorage?', opts: ['devtools', 'persist', 'immer', 'thunk'], a: 1 },
      { q: 'When is Zustand preferred over Context API?', opts: ['Frequent global state updates across many components', 'Static constants', 'CSS themes only', 'HTML forms'], a: 0 },
    ],
  },
  52: {
    title: 'Enterprise State with Redux Toolkit (Store, Slices, Reducers)',
    language: 'javascript',
    overview: 'Architect predictable enterprise state using Redux Toolkit configureStore, createSlice (with built-in Immer immutability), useSelector, and useDispatch.',
    tamilNotesMarkdown: `### 1. Redux Toolkit (RTK)
- **RTK ஏன்?** பழைய Redux-இல் இருந்த action types/switch boilerplate-ஐ நீக்கி \`createSlice\` மூலம் சுலபமாக்குகிறது.
- **Immer Built-in:** \`createSlice\` உள்ளே \`state.items.push(item)\` போல எழுதினாலும், பின்னணியில் Immer அதை immutable update-ஆக மாற்றும்!
- **Hooks:** \`useSelector\` (data படிக்க), \`useDispatch\` (action அனுப்ப).`,
    keyTakeaways: [
      'configureStore() automatically sets up Redux DevTools and thunk middleware.',
      'createSlice() generates action creators and reducer functions together.',
      'Immer inside createSlice lets you write mutating syntax safely without mutating real state.',
      'Read state with useSelector() and trigger actions with useDispatch().',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Notification Slice with createSlice',
        language: 'javascript',
        code: `import { createSlice, configureStore } from '@reduxjs/toolkit';\nconst uiSlice = createSlice({\n  name: 'ui',\n  initialState: { unread: 0 },\n  reducers: {\n    increment: (state) => { state.unread += 1; },\n    reset: (state) => { state.unread = 0; },\n  },\n});\nexport const { increment, reset } = uiSlice.actions;\nexport const store = configureStore({ reducer: { ui: uiSlice.reducer } });`,
        expectedOutput: 'Configured Redux store with increment and reset actions.',
        explanation: 'Uses RTK createSlice + Immer + configureStore.',
      },
      {
        title: 'Program 2: Dispatching from a Component',
        language: 'jsx',
        code: `// const unread = useSelector(s => s.ui.unread);\n// const dispatch = useDispatch(); dispatch(increment());`,
        expectedOutput: 'Reads unread count and dispatches increment action.',
        explanation: 'Standard React-Redux hook integration.',
      },
    ],
    quiz: [
      { q: 'Which library inside Redux Toolkit allows safe mutative syntax in reducers?', opts: ['Lodash', 'Immer', 'Axios', 'Zod'], a: 1 },
      { q: 'Which RTK function combines reducers and configures DevTools?', opts: ['createStore', 'configureStore', 'makeStore', 'initRedux'], a: 1 },
      { q: 'Which React-Redux hook reads data from the store?', opts: ['useStoreValue', 'useSelector', 'useDispatch', 'useSlice'], a: 1 },
      { q: 'Which hook triggers an action in Redux?', opts: ['useAction', 'useDispatch', 'useEmit', 'useTrigger'], a: 1 },
      { q: 'What does createSlice generate automatically?', opts: ['SQL tables', 'Action creators and reducer', 'CSS files', 'HTML routes'], a: 1 },
    ],
  },
  53: {
    title: 'Redux Toolkit createAsyncThunk & State Comparison',
    language: 'javascript',
    overview: 'Handle async API requests in Redux Toolkit with createAsyncThunk and extraReducers (pending, fulfilled, rejected), and compare Context vs Zustand vs Redux Toolkit.',
    tamilNotesMarkdown: `### 1. \`createAsyncThunk\` & State Management ஒப்பீடு
- **\`createAsyncThunk\`:** API call-இன் \`pending\`, \`fulfilled\`, \`rejected\` ஆகிய 3 lifecycle states-ஐ \`extraReducers\` மூலம் கையாள்கிறது.
- **எதைத் தேர்ந்தெடுப்பது?**
  - **Context API:** Auth / Theme போன்ற simple global values.
  - **Zustand:** Fast, lightweight client state (Cart, Modals).
  - **Redux Toolkit:** Large enterprise teams, strict DevTools time-travel debugging.`,
    keyTakeaways: [
      'createAsyncThunk dispatches pending, fulfilled, and rejected actions automatically.',
      'Handle thunk lifecycle states inside slice extraReducers(builder => ...).',
      'Use rejectWithValue() to pass clean server error messages into rejected state.',
      'Choose Context for low-frequency globals, Zustand for lean apps, and RTK for large teams.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Async Thunk & extraReducers',
        language: 'javascript',
        code: `import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';\nexport const fetchCourses = createAsyncThunk('courses/fetch', async () => {\n  const res = await fetch('/api/v1/courses/catalog');\n  return (await res.json()).data;\n});`,
        expectedOutput: 'Creates an async thunk dispatching pending/fulfilled/rejected.',
        explanation: 'Standard RTK async data-fetching pattern.',
      },
      {
        title: 'Program 2: Handling Pending & Fulfilled',
        language: 'javascript',
        code: `// extraReducers: (builder) => builder\n//   .addCase(fetchCourses.pending, (s) => { s.status = 'loading'; })\n//   .addCase(fetchCourses.fulfilled, (s, a) => { s.status = 'idle'; s.list = a.payload; })`,
        expectedOutput: 'Tracks loading status and stores fetched payload cleanly.',
        explanation: 'Builder callback syntax in RTK extraReducers.',
      },
    ],
    quiz: [
      { q: 'Which three action lifecycle states does createAsyncThunk dispatch?', opts: ['init, run, end', 'pending, fulfilled, rejected', 'start, pause, stop', 'get, post, put'], a: 1 },
      { q: 'Where are createAsyncThunk actions handled inside a slice?', opts: ['reducers', 'extraReducers', 'middleware', 'selectors'], a: 1 },
      { q: 'How do you return a custom error payload from a thunk?', opts: ['return null', 'thunkAPI.rejectWithValue(err)', 'console.error', 'throw 404'], a: 1 },
      { q: 'Which tool is lightest for a small-to-medium React app cart?', opts: ['Zustand', 'jQuery', 'GraphQL', 'Webpack'], a: 0 },
      { q: 'Why does Redux Toolkit include Redux DevTools support?', opts: ['Time-travel action inspection', 'Auto CSS styling', 'Database backup', 'Image resizing'], a: 0 },
    ],
  },
  54: {
    title: 'Mini Project Lab: Shopping Cart UI (State + Validation)',
    language: 'jsx',
    overview: 'Build P08: a complete Shopping Cart & Checkout UI integrating Zustand/RTK cart state (add, qty +/-, remove, coupon) with React Hook Form + Zod checkout validation.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P08): Shopping Cart + Checkout Validation
- **Cart Logic:** Add/remove item, \`+ / -\` quantity controls (qty >= 1), subtotal, 18% GST, total calculation.
- **Checkout Form:** React Hook Form + Zod validation (Name, Email, Address, Pincode 6 digits).`,
    keyTakeaways: [
      'Separate cart state management (Zustand/RTK) from checkout form validation (RHF + Zod).',
      'Clamp item quantity to >= 1 or remove item when decremented to 0.',
      'Derive subtotal, tax, and grand total from cart items rather than storing duplicates.',
      'Clear cart and show confirmation summary only after Zod validation passes.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Immutable Quantity Increment/Decrement',
        language: 'javascript',
        code: `const updateQty = (items, id, delta) =>\n  items.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0);`,
        expectedOutput: 'Adjusts quantity and auto-removes items when qty reaches 0.',
        explanation: 'Concise, bug-free cart quantity helper.',
      },
      {
        title: 'Program 2: Indian Pincode Checkout Zod Rule',
        language: 'javascript',
        code: `// pincode: z.string().regex(/^\\d{6}$/, 'Enter valid 6-digit pincode')`,
        expectedOutput: 'Validates 6-digit numeric pincode format.',
        explanation: 'Regex validation inside Zod checkout schema.',
      },
    ],
    quiz: [
      { q: 'What should happen when item quantity is decremented from 1 to 0?', opts: ['Become -1', 'Remove item from cart', 'Crash', 'Reset cart'], a: 1 },
      { q: 'Which combination best handles cart state + checkout form?', opts: ['Zustand/RTK + RHF/Zod', 'alert() + var', 'CSS Grid only', 'document.write'], a: 0 },
      { q: 'How should subtotal and tax be computed?', opts: ['Stored in separate useState', 'Derived from cart items array', 'Hardcoded', 'In CSS'], a: 1 },
      { q: 'Which Zod rule validates a 6-digit pincode?', opts: ['z.string().regex(/^\\d{6}$/)', 'z.boolean()', 'z.array()', 'z.date()'], a: 0 },
      { q: 'When should the cart be cleared during checkout?', opts: ['Before validation', 'After valid submission succeeds', 'On page load', 'On input focus'], a: 1 },
    ],
  },
  55: {
    title: 'How Node.js Works: V8, Event Loop & Server-Side JS',
    language: 'javascript',
    overview: 'Transition from browser JS to backend Node.js: V8 engine, libuv Event Loop, non-blocking I/O, process object, and running scripts via node CLI.',
    tamilNotesMarkdown: `### 1. Node.js என்றால் என்ன?
- **Browser-க்கு வெளியே JS:** Chrome-இன் **V8 Engine** + **libuv** (async I/O) சேர்ந்து உருவாக்கப்பட்ட server-side runtime தான் Node.js.
- **Non-Blocking I/O:** DB query அல்லது file read நடக்கும்போது server thread block ஆகாமல் மற்ற user requests-ஐக் கையாளும்!
- **Browser vs Node:** Node-இல் \`window\`, \`document\` கிடையாது; ஆனால் \`process\`, \`fs\`, \`path\`, \`os\` உள்ளன.`,
    keyTakeaways: [
      'Node.js runs JavaScript on the server using Chrome V8 and libuv for async non-blocking I/O.',
      'Browser globals (window, document) do not exist in Node.js; use process and built-in modules instead.',
      'Avoid CPU-heavy synchronous loops on the main thread so the Event Loop stays responsive.',
      'Use node --watch server.js (or nodemon) for fast backend development.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Inspecting Node Process Info',
        language: 'javascript',
        code: `console.log('Node Version:', process.version);\nconsole.log('Platform:', process.platform);\nconsole.log('PID:', process.pid);`,
        expectedOutput: 'Prints Node runtime version, OS platform, and process ID.',
        explanation: 'Uses the global Node.js process object.',
      },
      {
        title: 'Program 2: Non-Blocking Timer Order',
        language: 'javascript',
        code: `console.log('1: Start');\nsetTimeout(() => console.log('3: Async callback'), 0);\nPromise.resolve().then(() => console.log('2: Microtask'));`,
        expectedOutput: '1: Start -> 2: Microtask -> 3: Async callback',
        explanation: 'Demonstrates Node Event Loop priority: sync -> microtask -> timer.',
      },
    ],
    quiz: [
      { q: 'Which C++ library powers Node.js asynchronous I/O and Event Loop?', opts: ['React', 'libuv', 'Webpack', 'jQuery'], a: 1 },
      { q: 'Which JS engine compiles JavaScript in Node.js?', opts: ['SpiderMonkey', 'V8', 'Chakra', 'JavaScriptCore'], a: 1 },
      { q: 'Which global object exists in Node.js but NOT in browsers?', opts: ['Math', 'JSON', 'process', 'Promise'], a: 2 },
      { q: 'Does document.querySelector work in Node.js?', opts: ['Yes', 'No, there is no browser DOM', 'Only in ESM', 'Only on Windows'], a: 1 },
      { q: 'What does non-blocking I/O allow a Node server to do?', opts: ['Handle many concurrent requests without waiting idle on disk/network', 'Skip database queries', 'Run without RAM', 'Bypass HTTP'], a: 0 },
    ],
  },
  56: {
    title: 'Built-in Node Modules (fs, path, os) & CLI Args',
    language: 'javascript',
    overview: 'Read and write files asynchronously with fs/promises, construct cross-platform paths with path.join/resolve, read system metrics with os, and parse process.argv.',
    tamilNotesMarkdown: `### 1. Built-in Node Modules (\`fs\`, \`path\`, \`os\`)
- **\`fs/promises\`:** \`await fs.readFile()\`, \`await fs.writeFile()\` — server-இல் எப்போதும் async \`fs/promises\` பயன்படுத்துங்கள்.
- **\`path\` Module:** Windows (\`\\\`) vs Linux (\`/\`) சிக்கல் வராமல் இருக்க \`path.join(__dirname, 'data.json')\` பயன்படுத்துங்கள்.
- **\`process.argv\`:** Terminal-இல் அனுப்பும் CLI arguments-ஐப் படிக்க \`process.argv.slice(2)\`.`,
    keyTakeaways: [
      'Use node:fs/promises (async) instead of blocking *Sync methods in request handlers.',
      'Always use path.join() or path.resolve() rather than hardcoded "/" or "\\" slashes.',
      'In ES modules, derive __dirname via fileURLToPath(import.meta.url).',
      'Read CLI flags and positional args from process.argv.slice(2).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Cross-Platform Path & OS Info',
        language: 'javascript',
        code: `import path from 'node:path';\nimport os from 'node:os';\nconsole.log('Joined:', path.join('curriculum', 'month-01', 'README.md'));\nconsole.log('CPUs:', os.cpus().length);`,
        expectedOutput: 'Outputs OS-appropriate path and CPU core count.',
        explanation: 'Uses node: prefix built-in imports.',
      },
      {
        title: 'Program 2: Parsing CLI Arguments',
        language: 'javascript',
        code: `const args = process.argv.slice(2);\nconsole.log('CLI Args:', args);`,
        expectedOutput: 'Logs array of arguments passed after the script filename.',
        explanation: 'First two elements of process.argv are node executable and script path.',
      },
    ],
    quiz: [
      { q: 'Why prefer fs/promises over fs.readFileSync in a web server?', opts: ['Avoids blocking the Event Loop for other users', 'Shorter name', 'Works without disk', 'Deletes files'], a: 0 },
      { q: 'Which module builds OS-independent file paths?', opts: ['os', 'path', 'url', 'fs'], a: 1 },
      { q: 'Where do user CLI arguments start in process.argv?', opts: ['Index 0', 'Index 1', 'Index 2', 'Index 3'], a: 2 },
      { q: 'Which built-in module gives free memory and CPU info?', opts: ['path', 'os', 'http', 'crypto'], a: 1 },
      { q: 'How do you get __dirname in an ES module (.mjs / type: module)?', opts: ['Available automatically', 'path.dirname(fileURLToPath(import.meta.url))', 'process.dir', 'fs.cwd()'], a: 1 },
    ],
  },
  57: {
    title: 'npm, package.json, Scripts & Semantic Versioning',
    language: 'json',
    overview: 'Manage dependencies with npm, understand package.json vs package-lock.json, configure npm scripts, and decode SemVer (^major.minor.patch).',
    tamilNotesMarkdown: `### 1. \`npm\`, \`package.json\` & SemVer
- **\`package.json\` vs \`package-lock.json\`:** \`package.json\` தேவைப்படும் packages & scripts பட்டியல்; \`package-lock.json\` சரியான exact versions-ஐ lock செய்யும் (இரண்டையும் Git-இல் commit செய்ய வேண்டும்!).
- **\`node_modules\`:** மிகப் பெரிய folder — கட்டாயம் \`.gitignore\`-இல் சேர்க்க வேண்டும்.
- **SemVer (\`MAJOR.MINOR.PATCH\`):** \`^4.18.2\` என்றால் compatible minor/patch updates அனுமதிக்கும் (\`4.x.x\`).`,
    keyTakeaways: [
      'Always commit package.json and package-lock.json; always gitignore node_modules/.',
      'SemVer is MAJOR.MINOR.PATCH: breaking changes bump MAJOR; new features bump MINOR.',
      'Use npm ci in CI/CD pipelines for deterministic installs from package-lock.json.',
      'Separate runtime dependencies from devDependencies (nodemon, eslint, vitest).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Clean Backend package.json Scripts',
        language: 'json',
        code: `{\n  "name": "msr-api",\n  "type": "module",\n  "scripts": {\n    "start": "node server.js",\n    "dev": "nodemon server.js",\n    "test": "node --test"\n  }\n}`,
        expectedOutput: 'Enables ESM imports and npm run dev / npm start workflows.',
        explanation: 'Minimal production-ready Node package.json.',
      },
      {
        title: 'Program 2: Reading package.json Version in Node',
        language: 'javascript',
        code: `import fs from 'node:fs';\nconst pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));\nconsole.log(pkg.name, pkg.version);`,
        expectedOutput: 'Prints project name and semantic version.',
        explanation: 'Reads local package metadata cleanly.',
      },
    ],
    quiz: [
      { q: 'Which folder should NEVER be committed to Git?', opts: ['src/', 'node_modules/', 'server/', 'client/'], a: 1 },
      { q: 'In SemVer 6.19.3, what does 6 represent?', opts: ['PATCH', 'MINOR', 'MAJOR (breaking changes)', 'BUILD'], a: 2 },
      { q: 'What is the purpose of package-lock.json?', opts: ['Hides secrets', 'Locks exact dependency tree versions across machines', 'Stores CSS', 'Runs tests'], a: 1 },
      { q: 'Which flag installs a package into devDependencies?', opts: ['--save-dev / -D', '--global / -g', '--prod', '--force'], a: 0 },
      { q: 'Which command runs a custom script named "seed" in package.json?', opts: ['npm seed', 'npm run seed', 'node seed', 'npx seed'], a: 1 },
    ],
  },
  58: {
    title: 'Node http Module, Request/Response Cycle & Status Codes',
    language: 'javascript',
    overview: 'Build a raw HTTP server with node:http to understand req.method, req.url, JSON headers, streaming request bodies, and HTTP status codes (200, 201, 400, 401, 404, 500).',
    tamilNotesMarkdown: `### 1. Node \`http\` Module & Status Codes
- **Express-க்கு அடிப்படை:** Express பின்னணியில் Node-இன் \`http.createServer((req, res) => ...)\`-ஐத் தான் பயன்படுத்துகிறது!
- **முக்கிய Status Codes:**
  - \`200 OK\`, \`201 Created\`, \`400 Bad Request\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`, \`500 Internal Server Error\`.`,
    keyTakeaways: [
      'http.createServer((req, res) => ...) handles raw incoming requests and outgoing responses.',
      'Always set Content-Type: application/json and an accurate HTTP status code.',
      '2xx = Success, 4xx = Client Error, 5xx = Server Error.',
      'Every request path must call res.end() or the client hangs indefinitely.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Raw Node HTTP JSON Server',
        language: 'javascript',
        code: `import http from 'node:http';\nconst server = http.createServer((req, res) => {\n  res.setHeader('Content-Type', 'application/json');\n  if (req.url === '/health') {\n    res.statusCode = 200;\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  res.statusCode = 404;\n  res.end(JSON.stringify({ error: 'Not Found' }));\n});\nconsole.log(typeof server.listen);`,
        expectedOutput: 'function',
        explanation: 'Demonstrates manual routing and status codes without Express.',
      },
      {
        title: 'Program 2: Status Code Lookup Map',
        language: 'javascript',
        code: `const STATUS = { OK: 200, CREATED: 201, BAD_REQUEST: 400, UNAUTHORIZED: 401, NOT_FOUND: 404 };\nconsole.log(STATUS.CREATED, STATUS.UNAUTHORIZED);`,
        expectedOutput: '201 401',
        explanation: 'Keeps HTTP response codes semantic and consistent.',
      },
    ],
    quiz: [
      { q: 'Which HTTP status code indicates a new resource was successfully created?', opts: ['200', '201', '204', '301'], a: 1 },
      { q: 'Which status code means authentication is missing or invalid?', opts: ['400', '401', '404', '500'], a: 1 },
      { q: 'Which status code means authenticated user lacks permission?', opts: ['401', '403', '404', '429'], a: 1 },
      { q: 'What happens if a Node http handler never calls res.end()?', opts: ['Auto-closes in 1ms', 'Client request hangs/times out', 'Returns 200', 'Restarts server'], a: 1 },
      { q: 'Which header tells clients the response body is JSON?', opts: ['Accept', 'Content-Type: application/json', 'Authorization', 'Host'], a: 1 },
    ],
  },
  59: {
    title: 'Environment Variables (.env) & Nodemon Dev Workflow',
    language: 'javascript',
    overview: 'Keep secrets (DATABASE_URL, JWT_SECRET, API keys) out of source control using .env, dotenv, .env.example, and auto-restart servers in development with nodemon.',
    tamilNotesMarkdown: `### 1. Environment Variables (\`.env\`)
- **பாதுகாப்பு விதி:** Passwords, DB URLs, JWT secrets ஆகியவற்றை code-இல் hardcode செய்யக்கூடாது! \`.env\` file-இல் வைத்து \`.gitignore\`-இல் சேர்க்க வேண்டும்.
- **\`.env.example\`:** Team members-க்காக key பெயர்கள் மட்டும் (values இல்லாமல்) \`.env.example\`-இல் commit செய்யுங்கள்.`,
    keyTakeaways: [
      'Never commit .env files containing real secrets or database URLs to Git.',
      'Provide a .env.example template documenting all required environment variable names.',
      'Load .env early at app startup using dotenv.config() or node --env-file=.env.',
      'Fail fast on startup if critical production variables like DATABASE_URL are missing.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Centralized env.js Config Loader',
        language: 'javascript',
        code: `import dotenv from 'dotenv';\ndotenv.config();\nexport const env = {\n  port: Number(process.env.PORT) || 5000,\n  nodeEnv: process.env.NODE_ENV || 'development',\n};\nconsole.log(env);`,
        expectedOutput: '{ port: 5000, nodeEnv: "development" }',
        explanation: 'Centralizes process.env parsing and defaults in one config file.',
      },
      {
        title: 'Program 2: Fail-Fast Required Env Guard',
        language: 'javascript',
        code: `function requireEnv(name) {\n  if (!process.env[name]) throw new Error(\`Missing env var: \${name}\`);\n  return process.env[name];\n}\nconsole.log(typeof requireEnv);`,
        expectedOutput: 'function',
        explanation: 'Surfaces misconfigured deployments immediately on boot.',
      },
    ],
    quiz: [
      { q: 'Which file should be added to .gitignore?', opts: ['.env.example', '.env', 'package.json', 'README.md'], a: 1 },
      { q: 'Why commit .env.example to Git?', opts: ['Documents required env keys without exposing secrets', 'Stores passwords', 'Runs Vite', 'Replaces package.json'], a: 0 },
      { q: 'Where are environment variables read from in Node.js?', opts: ['window.env', 'process.env', 'os.env', 'fs.env'], a: 1 },
      { q: 'What tool automatically restarts a Node server when files change in dev?', opts: ['nodemon (or node --watch)', 'eslint', 'prettier', 'jest'], a: 0 },
      { q: 'What type are all values on process.env?', opts: ['Number', 'Boolean', 'String or undefined', 'Object'], a: 2 },
    ],
  },
  60: {
    title: 'Mini Project Lab: Node.js File/Task CLI Tool',
    language: 'javascript',
    overview: 'Build P09: a persistent Node.js Task Manager CLI supporting add, list, done, and delete commands backed by a local JSON file via fs/promises.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P09): Node.js Task CLI
- **Commands:** \`node cli.js add "Learn Express"\`, \`node cli.js list\`, \`node cli.js done 1\`, \`node cli.js delete 1\`.
- **Persistence:** \`tasks.json\` file-ஐ \`fs/promises\` மூலம் படித்து update செய்து சேமிக்கவும்.`,
    keyTakeaways: [
      'Combine process.argv, fs/promises, path, and JSON serialization in a real CLI.',
      'Handle missing tasks.json gracefully by returning an empty array [] on ENOENT.',
      'Print clear usage instructions when an unknown CLI command is entered.',
      'Use process.exitCode = 1 on invalid CLI arguments.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe JSON File Load/Save for CLI',
        language: 'javascript',
        code: `import fs from 'node:fs/promises';\nasync function loadTasks(file) {\n  try { return JSON.parse(await fs.readFile(file, 'utf8')); }\n  catch { return []; }\n}\nconsole.log(typeof loadTasks);`,
        expectedOutput: 'function',
        explanation: 'Creates clean fallback [] when tasks.json does not exist yet.',
      },
      {
        title: 'Program 2: CLI Command Dispatcher',
        language: 'javascript',
        code: `const [cmd, ...rest] = ['add', 'Build', 'CLI'];\nif (cmd === 'add') console.log('Adding:', rest.join(' '));`,
        expectedOutput: 'Adding: Build CLI',
        explanation: 'Destructures subcommand and remaining text arguments cleanly.',
      },
    ],
    quiz: [
      { q: 'How should a CLI handle tasks.json not existing on first run?', opts: ['Crash immediately', 'Catch ENOENT and start with []', 'Delete project', 'Use localStorage'], a: 1 },
      { q: 'Which array destructuring extracts command and args from argv?', opts: ['const [cmd, ...args] = process.argv.slice(2)', 'const {cmd} = process.argv', 'process.argv[0]', 'fs.argv'], a: 0 },
      { q: 'Which exit code signals an error in a CLI?', opts: ['0', '1 (non-zero)', '200', '404'], a: 1 },
      { q: 'Why format JSON with JSON.stringify(data, null, 2)?', opts: ['Makes tasks.json human-readable', 'Compresses bytes', 'Encrypts file', 'Faster parse'], a: 0 },
      { q: 'Which Node module writes tasks to disk asynchronously?', opts: ['fs/promises', 'os', 'http', 'events'], a: 0 },
    ],
  },
  61: {
    title: 'Express.js Setup, Routing & Request Lifecycle',
    language: 'javascript',
    overview: 'Scaffold an Express server, parse JSON bodies with express.json(), define modular Router() endpoints, and trace the request-response middleware lifecycle.',
    tamilNotesMarkdown: `### 1. Express.js Setup & Routing
- **Express ஏன்?** Raw \`node:http\` routing & JSON parsing-ஐ மிக எளிதாக மாற்றும் minimal Node web framework.
- **\`express.json()\`:** POST/PUT body-இல் வரும் JSON-ஐ \`req.body\`-ஆக மாற்ற கட்டாயம் \`app.use(express.json())\` சேர்க்க வேண்டும்!
- **Modular \`Router()\`:** Routes-ஐத் தனித்தனி files-இல் (\`course.routes.js\`, \`auth.routes.js\`) பிரிக்க \`express.Router()\` உதவுகிறது.`,
    keyTakeaways: [
      'app.use(express.json()) is required to populate req.body for JSON requests.',
      'express.Router() groups related endpoints cleanly into separate route modules.',
      'Express matches routes in top-to-bottom registration order.',
      'Export app separately from app.listen() so tests and serverless runtimes can import app cleanly.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Express Health & Modular Router',
        language: 'javascript',
        code: `import express from 'express';\nconst app = express();\napp.use(express.json());\napp.get('/api/v1/health', (_req, res) => res.json({ success: true }));\nexport default app;`,
        expectedOutput: 'Creates an Express app ready for local listen or serverless export.',
        explanation: 'Separates app creation from server.listen().',
      },
      {
        title: 'Program 2: Modular Course Router',
        language: 'javascript',
        code: `import { Router } from 'express';\nconst router = Router();\nrouter.get('/', (_req, res) => res.json({ courses: [] }));\nexport default router;`,
        expectedOutput: 'Mountable router for /api/v1/courses.',
        explanation: 'Keeps route definitions modular.',
      },
    ],
    quiz: [
      { q: 'Which middleware parses incoming JSON request bodies into req.body?', opts: ['express.static()', 'express.json()', 'express.Router()', 'cors()'], a: 1 },
      { q: 'Why separate app.js from server.js (app.listen)?', opts: ['Allows Supertest and serverless platforms like Vercel to import app without binding a port', 'Required by HTML', 'Makes CSS faster', 'Avoids npm'], a: 0 },
      { q: 'In what order does Express evaluate middleware and routes?', opts: ['Alphabetical', 'Top-to-bottom registration order', 'Bottom-to-top', 'Random'], a: 1 },
      { q: 'Which class creates a mini mountable route handler?', opts: ['express.Router()', 'express.Server()', 'express.Group()', 'express.Path()'], a: 0 },
      { q: 'Which method sends a JSON response with status 201?', opts: ['res.status(201).json(data)', 'res.send(201)', 'res.code(201)', 'req.json(201)'], a: 0 },
    ],
  },
  62: {
    title: 'RESTful API Principles, HTTP Methods & Postman Testing',
    language: 'javascript',
    overview: 'Design clean resource-oriented REST endpoints using nouns (/api/v1/courses) and HTTP verbs (GET, POST, PUT/PATCH, DELETE), and test payloads & headers in Postman/Thunder Client.',
    tamilNotesMarkdown: `### 1. RESTful API Design
- **Resource Nouns:** URL-இல் verbs (\`/getUsers\`) வேண்டாம்; nouns (\`GET /api/v1/users\`, \`POST /api/v1/users\`, \`PATCH /api/v1/users/:id\`, \`DELETE /api/v1/users/:id\`) பயன்படுத்துங்கள்.
- **PUT vs PATCH:** \`PUT\` முழு record-ஐயும் மாற்றும்; \`PATCH\` குறிப்பிட்ட fields-ஐ மட்டும் update செய்யும்.
- **Idempotency:** \`GET\`, \`PUT\`, \`DELETE\` மீண்டும் மீண்டும் அழைத்தாலும் ஒரே விளைவைத் தரும்; \`POST\` புதிய record உருவாக்கும்.`,
    keyTakeaways: [
      'Use plural resource nouns in URLs (/api/v1/notes) and HTTP verbs for actions.',
      'GET reads, POST creates (201), PATCH partially updates, DELETE removes (200/204).',
      'Return consistent JSON envelopes ({ success, message, data }).',
      'Test every happy path and error status (400, 404) in Postman or Thunder Client.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Standard REST CRUD Route Table',
        language: 'javascript',
        code: `// GET    /api/v1/notes      -> List notes (200)\n// POST   /api/v1/notes      -> Create note (201)\n// GET    /api/v1/notes/:id  -> Single note (200 / 404)\n// PATCH  /api/v1/notes/:id  -> Update note (200 / 404)\n// DELETE /api/v1/notes/:id  -> Delete note (200 / 404)\nconsole.log('REST CRUD pattern ready');`,
        expectedOutput: 'REST CRUD pattern ready',
        explanation: 'Standard resource-oriented REST endpoint structure.',
      },
      {
        title: 'Program 2: Consistent API Response Helper',
        language: 'javascript',
        code: `class ApiResponse {\n  constructor(statusCode, data, message = 'Success') {\n    this.success = statusCode < 400;\n    this.statusCode = statusCode;\n    this.message = message;\n    this.data = data;\n  }\n}\nconsole.log(new ApiResponse(201, { id: 1 }, 'Created'));`,
        expectedOutput: '{ success: true, statusCode: 201, message: "Created", data: { id: 1 } }',
        explanation: 'Standardizes every backend JSON response.',
      },
    ],
    quiz: [
      { q: 'Which REST endpoint design follows best practices?', opts: ['POST /api/createUser', 'POST /api/v1/users', 'GET /api/deleteUser/5', 'PUT /api/getUsers'], a: 1 },
      { q: 'What is the difference between PUT and PATCH?', opts: ['PUT replaces the whole resource; PATCH applies partial updates', 'PATCH is only for files', 'PUT is faster', 'No difference'], a: 0 },
      { q: 'Which HTTP method should never mutate server state?', opts: ['POST', 'GET', 'DELETE', 'PATCH'], a: 1 },
      { q: 'Which status code fits a newly created resource?', opts: ['200', '201', '400', '404'], a: 1 },
      { q: 'Why version APIs like /api/v1/?', opts: ['Allows evolving v2 without breaking existing v1 clients', 'Required by Express', 'Faster DNS', 'Improves CSS'], a: 0 },
    ],
  },
  63: {
    title: 'Middleware Architecture (Built-in, Custom, Third-Party)',
    language: 'javascript',
    overview: 'Understand the (req, res, next) middleware pipeline in Express, write custom auth/logging middleware, and distinguish app-level vs route-level middleware.',
    tamilNotesMarkdown: `### 1. Express Middleware Pipeline
- **Middleware என்றால் என்ன?** Request-க்கும் final Response-க்கும் இடையில் இயங்கும் function: \`(req, res, next) => { ... next(); }\`.
- **\`next()\` மறந்தால்:** Request அப்படியே நின்றுவிடும் (hang ஆகும்)!
- **வகைகள்:** Built-in (\`express.json()\`), Third-party (\`helmet()\`, \`cors()\`, \`morgan()\`), Custom (\`protect\`, \`requireRole\`), Error-handling (4 params: \`(err, req, res, next)\`).`,
    keyTakeaways: [
      'Middleware functions receive (req, res, next) and must either send a response or call next().',
      'Attach request-scoped data like req.user inside auth middleware for downstream controllers.',
      'Apply route-level middleware (protect, validate) only to routes that need it.',
      'Error-handling middleware is identified by having 4 parameters: (err, req, res, next).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Custom Request Timer Middleware',
        language: 'javascript',
        code: `export function requestTimer(req, res, next) {\n  const start = Date.now();\n  res.on('finish', () => {\n    console.log(\`\${req.method} \${req.originalUrl} -> \${res.statusCode} (\${Date.now() - start}ms)\`);\n  });\n  next();\n}`,
        expectedOutput: 'Logs HTTP method, URL, status code, and latency after response finishes.',
        explanation: 'Clean custom middleware calling next() immediately.',
      },
      {
        title: 'Program 2: Role Guard Middleware Factory',
        language: 'javascript',
        code: `export const requireRole = (...roles) => (req, res, next) => {\n  if (!req.user || !roles.includes(req.user.role)) {\n    return res.status(403).json({ success: false, message: 'Forbidden' });\n  }\n  next();\n};`,
        expectedOutput: 'Blocks unauthorized roles with 403 and lets allowed roles pass.',
        explanation: 'Higher-order middleware factory pattern.',
      },
    ],
    quiz: [
      { q: 'What happens if a middleware neither calls res.send/json nor calls next()?', opts: ['Skips to next route', 'Request hangs until timeout', 'Returns 200', 'Throws 404'], a: 1 },
      { q: 'How many parameters does Express error-handling middleware take?', opts: ['2', '3', '4 (err, req, res, next)', '5'], a: 2 },
      { q: 'What does next(err) do in Express?', opts: ['Continues normal routes', 'Skips straight to error-handling middleware', 'Restarts server', 'Deletes req.body'], a: 1 },
      { q: 'Which middleware sets security HTTP headers?', opts: ['morgan', 'helmet', 'multer', 'cors'], a: 1 },
      { q: 'Where do auth middlewares typically attach the authenticated user?', opts: ['res.user', 'req.user', 'process.user', 'app.user'], a: 1 },
    ],
  },
  64: {
    title: 'Params, Query Strings, Pagination & Filtering',
    language: 'javascript',
    overview: 'Extract route parameters (req.params) and query filters (req.query), and implement safe server-side pagination (page, limit, skip, totalPages) and search filtering.',
    tamilNotesMarkdown: `### 1. Params, Query Strings & Pagination
- **\`req.params\`:** URL path-இல் உள்ள ID (\`/courses/:id\` -> \`req.params.id\`).
- **\`req.query\`:** \`?\` பிறகு வரும் filter/search/pagination (\`/courses?page=2&limit=10&level=beginner\`).
- **Pagination Formula:** \`skip = (page - 1) * limit\`. \`limit\`-க்கு எப்போதும் max cap (எ.கா. \`Math.min(limit, 50)\`) வையுங்கள்!`,
    keyTakeaways: [
      'Use req.params for resource identifiers (/courses/:id) and req.query for filtering/pagination.',
      'Always clamp page >= 1 and cap limit (e.g. max 50) to protect DB performance.',
      'Calculate skip = (page - 1) * limit and totalPages = Math.ceil(total / limit).',
      'Return pagination metadata ({ page, limit, total, totalPages }) alongside items.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Pagination Helper',
        language: 'javascript',
        code: `function getPagination(query) {\n  const page = Math.max(1, Number(query.page) || 1);\n  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));\n  return { page, limit, skip: (page - 1) * limit };\n}\nconsole.log(getPagination({ page: '3', limit: '200' }));`,
        expectedOutput: '{ page: 3, limit: 50, skip: 100 }',
        explanation: 'Prevents negative pages and caps limit at 50.',
      },
      {
        title: 'Program 2: Filtering & Sorting In-Memory Demo',
        language: 'javascript',
        code: `const items = [{ title: 'React', level: 'mid' }, { title: 'HTML', level: 'beginner' }];\nconst level = 'beginner';\nconsole.log(items.filter(i => !level || i.level === level));`,
        expectedOutput: "[{ title: 'HTML', level: 'beginner' }]",
        explanation: 'Applies optional query filter cleanly.',
      },
    ],
    quiz: [
      { q: 'Where is :courseId stored for route /courses/:courseId?', opts: ['req.query', 'req.params', 'req.body', 'req.headers'], a: 1 },
      { q: 'Where is ?page=2&sort=asc stored in Express?', opts: ['req.params', 'req.query', 'req.body', 'req.cookies'], a: 1 },
      { q: 'What is the correct skip formula for 1-based pagination?', opts: ['page * limit', '(page - 1) * limit', 'limit - page', 'page + limit'], a: 1 },
      { q: 'Why cap limit (e.g. Math.min(limit, 50)) on list APIs?', opts: ['Prevents clients from requesting 1,000,000 rows and crashing DB/RAM', 'Required by HTTP', 'Fixes CORS', 'Sorts faster'], a: 0 },
      { q: 'What data type are values inside req.query by default?', opts: ['Number', 'String (or array/undefined)', 'Boolean', 'Date'], a: 1 },
    ],
  },
  65: {
    title: 'Centralized Error Handling & Async Wrappers',
    language: 'javascript',
    overview: 'Eliminate repetitive try/catch blocks in Express controllers using asyncHandler(), throw structured ApiError instances, and catch all errors in one centralized errorHandler middleware.',
    tamilNotesMarkdown: `### 1. Centralized Error Handling
- **\`asyncHandler\`:** ஒவ்வொரு controller-இலும் \`try/catch\` எழுதாமல் async errors-ஐத் தானாக \`next(err)\`-க்கு அனுப்பும் wrapper.
- **\`ApiError\` Class:** \`throw new ApiError(404, 'Lesson not found');\` எனத் தெளிவான HTTP status code & message கொடுக்க உதவும்.
- **Error Middleware:** 4 arguments \`(err, req, res, next)\` — Production-இல் stack trace-ஐ hide செய்ய வேண்டும்!`,
    keyTakeaways: [
      'Wrap async controllers in asyncHandler so rejected promises forward to errorHandler.',
      'Use a custom ApiError(statusCode, message) class for predictable operational errors.',
      'Register notFoundHandler and errorHandler as the very last middlewares in app.js.',
      'Never leak raw stack traces to clients when NODE_ENV === "production".',
    ],
    practicePrograms: [
      {
        title: 'Program 1: asyncHandler & ApiError Utility',
        language: 'javascript',
        code: `export class ApiError extends Error {\n  constructor(statusCode, message) {\n    super(message);\n    this.statusCode = statusCode;\n  }\n}\nexport const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);`,
        expectedOutput: 'Forwards any thrown or rejected error straight to Express error middleware.',
        explanation: 'Clean DRY error-handling foundation used across production Express APIs.',
      },
      {
        title: 'Program 2: Centralized errorHandler Middleware',
        language: 'javascript',
        code: `export function errorHandler(err, _req, res, _next) {\n  const status = err.statusCode || 500;\n  res.status(status).json({ success: false, message: err.message || 'Server error' });\n}`,
        expectedOutput: 'Formats every API error into a consistent JSON response.',
        explanation: 'Last middleware in Express pipeline.',
      },
    ],
    quiz: [
      { q: 'Where must errorHandler be registered in app.js?', opts: ['First middleware', 'After all routes and notFoundHandler', 'Before express.json()', 'Inside routes'], a: 1 },
      { q: 'What does asyncHandler do when an async controller throws?', opts: ['Crashes Node', 'Calls next(err) automatically', 'Returns 200', 'Retries 3 times'], a: 1 },
      { q: 'Why hide err.stack in production responses?', opts: ['Prevents leaking internal file paths and implementation details', 'Saves CSS', 'Required by JSON', 'Makes HTTP 201'], a: 0 },
      { q: 'What distinguishes error middleware from normal middleware in Express?', opts: ['Name must be errorHandler', '4 parameters: (err, req, res, next)', 'Must be async', 'Must use Router'], a: 1 },
      { q: 'What default status code should unknown errors return?', opts: ['200', '400', '404', '500'], a: 3 },
    ],
  },
  66: {
    title: 'Mini Project Lab: Express.js Notes API',
    language: 'javascript',
    overview: 'Build P10: a modular Express Notes REST API with CRUD endpoints, search/tag filtering, pagination, ApiError, and centralized error handling.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P10): Express Notes API
- **Endpoints:** \`GET /api/v1/notes\`, \`POST /api/v1/notes\`, \`PATCH /api/v1/notes/:id\`, \`DELETE /api/v1/notes/:id\`.
- **Quality:** Input validation (title required), 404 when ID not found, query filtering by \`tag\`, and Postman verification.`,
    keyTakeaways: [
      'Structure the Notes API into routes/, controllers/, and middleware/ folders.',
      'Validate title/content on POST and return 400 if missing.',
      'Return 404 ApiError when updating or deleting a non-existent note ID.',
      'Verify all 5 CRUD endpoints plus error cases in Postman.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Notes Controller Create & List',
        language: 'javascript',
        code: `const notes = [];\nexport const createNote = (req, res) => {\n  const { title, body = '' } = req.body;\n  if (!title?.trim()) return res.status(400).json({ success: false, message: 'Title required' });\n  const note = { id: String(Date.now()), title: title.trim(), body };\n  notes.push(note);\n  res.status(201).json({ success: true, data: note });\n};`,
        expectedOutput: 'Validates title and returns 201 Created with new note.',
        explanation: 'Clean controller logic for P10 Notes API.',
      },
      {
        title: 'Program 2: 404 Guard on Single Note Lookup',
        language: 'javascript',
        code: `const findNoteOr404 = (list, id) => {\n  const found = list.find(n => n.id === id);\n  if (!found) throw new Error('Note not found');\n  return found;\n};`,
        expectedOutput: 'Throws clean error when note ID does not exist.',
        explanation: 'Reusable lookup helper for GET/:id, PATCH/:id, DELETE/:id.',
      },
    ],
    quiz: [
      { q: 'What status should POST /api/v1/notes return if title is empty?', opts: ['200', '201', '400 Bad Request', '500'], a: 2 },
      { q: 'What status should DELETE /api/v1/notes/unknown return?', opts: ['200', '204', '404 Not Found', '302'], a: 2 },
      { q: 'Which HTTP method updates only the title of an existing note?', opts: ['GET', 'POST', 'PATCH', 'HEAD'], a: 2 },
      { q: 'Where should req.body parsing be enabled?', opts: ['Inside each controller', 'Once globally via app.use(express.json())', 'In package.json', 'In .env'], a: 1 },
      { q: 'Why return { success: true, data: ... } consistently?', opts: ['Frontend clients can parse all responses uniformly', 'Required by Node', 'Smaller JSON', 'Disables CORS'], a: 0 },
    ],
  },
  67: {
    title: 'MVC Architecture: Separating Routes, Controllers & Services',
    language: 'javascript',
    overview: 'Refactor growing Express backends into clean layered architecture: Routes (HTTP mapping) -> Controllers (req/res) -> Services (business logic) -> Models (data access).',
    tamilNotesMarkdown: `### 1. MVC / Layered Architecture
- **Routes:** URL path & middleware மட்டும் (\`router.post('/login', validate, login)\`).
- **Controllers:** \`req.body\`, \`req.params\` எடுத்து Service-ஐ அழைத்து \`res.json()\` அனுப்பும்.
- **Services:** Pure business logic (XP கணக்கிடுதல், invoice உருவாக்குதல்) — HTTP \`req\`/\`res\` சார்ந்து இருக்காது!`,
    keyTakeaways: [
      'Routes map URLs and attach auth/validation middlewares.',
      'Controllers translate HTTP requests into service calls and format HTTP responses.',
      'Services hold reusable business logic independent of Express req/res objects.',
      'Models encapsulate database schemas and queries.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Clean Service Function (No req/res)',
        language: 'javascript',
        code: `export function calculateInvoiceTotal(subtotal, discountPct = 0, gstPct = 18) {\n  const discounted = subtotal * (1 - discountPct / 100);\n  const tax = Number((discounted * (gstPct / 100)).toFixed(2));\n  return { subtotal, tax, total: Number((discounted + tax).toFixed(2)) };\n}\nconsole.log(calculateInvoiceTotal(1000, 10));`,
        expectedOutput: '{ subtotal: 1000, tax: 162, total: 1062 }',
        explanation: 'Pure service logic easy to unit test without HTTP mocks.',
      },
      {
        title: 'Program 2: Thin Controller Calling Service',
        language: 'javascript',
        code: `// export const getQuote = asyncHandler(async (req, res) => {\n//   const quote = calculateInvoiceTotal(Number(req.query.amount));\n//   res.json({ success: true, data: quote });\n// });`,
        expectedOutput: 'Thin controller delegates math to service.',
        explanation: 'Keeps controllers concise and readable.',
      },
    ],
    quiz: [
      { q: 'Which layer should contain pure business logic like pricing or XP calculation?', opts: ['Routes', 'Services', 'Public HTML', 'CORS middleware'], a: 1 },
      { q: 'What is the main responsibility of a Controller?', opts: ['Direct SQL string building', 'Reading req data, calling services, sending res', 'Styling React', 'Running cron'], a: 1 },
      { q: 'Why keep req and res out of Service functions?', opts: ['Makes services reusable across HTTP, cron jobs, and unit tests', 'Express forbids it', 'Faster JSON', 'Avoids npm'], a: 0 },
      { q: 'What belongs in a Routes file?', opts: ['HTTP verb + path + middleware + controller binding', 'Database connection', 'React JSX', 'HTML templates'], a: 0 },
      { q: 'What does MVC stand for?', opts: ['Model-View-Controller', 'Module-Variable-Class', 'Main-View-Config', 'Model-Vite-Client'], a: 0 },
    ],
  },
  68: {
    title: 'Request Validation in Express (Zod / Express-Validator)',
    language: 'javascript',
    overview: 'Protect APIs from malformed payloads by building reusable Zod validation middleware for req.body, req.query, and req.params, returning clean 400 field errors.',
    tamilNotesMarkdown: `### 1. Express Request Validation with Zod
- **Never Trust Client Input:** Frontend validation-ஐ bypass செய்து Postman/curl மூலம் தவறான data வரலாம். எனவே Backend-இல் கட்டாயம் validation வேண்டும்!
- **Validate Middleware:** \`validate(schema)\` middleware \`schema.safeParse(req.body)\` சரிபார்த்து, பிழை இருந்தால் \`400 Bad Request\` அனுப்பும்.`,
    keyTakeaways: [
      'Client-side validation is for UX; server-side validation is mandatory for security.',
      'Build one reusable validate(schema) middleware instead of repeating checks in every controller.',
      'Validate req.body, req.params, and req.query with Zod and strip unknown fields.',
      'Return structured 400 validation errors listing each invalid field.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Reusable Zod Express Middleware',
        language: 'javascript',
        code: `export const validateBody = (schema) => (req, res, next) => {\n  const parsed = schema.safeParse(req.body);\n  if (!parsed.success) {\n    return res.status(400).json({ success: false, errors: parsed.error.flatten().fieldErrors });\n  }\n  req.body = parsed.data;\n  next();\n};`,
        expectedOutput: 'Sanitizes req.body to validated schema fields or returns 400 fieldErrors.',
        explanation: 'Drops unexpected extra properties automatically via Zod.',
      },
      {
        title: 'Program 2: Applying validateBody to a Route',
        language: 'javascript',
        code: `// router.post('/courses', protect, validateBody(createCourseSchema), createCourse);`,
        expectedOutput: 'Controller only executes when req.body matches createCourseSchema.',
        explanation: 'Declarative route-level validation.',
      },
    ],
    quiz: [
      { q: 'Why is server-side validation mandatory even if React validates forms?', opts: ['Attackers can call the API directly with curl/Postman', 'React validation is slow', 'Browsers require it', 'Zod only runs in Node'], a: 0 },
      { q: 'What HTTP status code should validation failures return?', opts: ['200', '400 Bad Request', '401', '500'], a: 1 },
      { q: 'Why assign req.body = parsed.data after Zod parses?', opts: ['Strips unknown fields and applies defaults/coercions', 'Deletes body', 'Encrypts JSON', 'Logs user out'], a: 0 },
      { q: 'What does schema.safeParse() return on failure?', opts: ['Throws SyntaxError', '{ success: false, error }', 'null', 'undefined'], a: 1 },
      { q: 'Where should validateBody() be placed in a route?', opts: ['After controller', 'Before controller', 'In errorHandler', 'In frontend CSS'], a: 1 },
    ],
  },
  69: {
    title: 'CORS, Security Headers (helmet) & Logging (morgan)',
    language: 'javascript',
    overview: 'Understand Same-Origin Policy & CORS preflight (OPTIONS), configure allowed origins with credentials, harden headers with helmet(), and log HTTP traffic with morgan.',
    tamilNotesMarkdown: `### 1. CORS, Helmet & Morgan
- **CORS:** Frontend (\`localhost:5173\`) Backend (\`localhost:5000\`)-ஐ அழைக்கும்போது Browser பாதுகாப்புக்காக CORS header-ஐச் சரிபார்க்கும். \`cors({ origin: env.clientUrl, credentials: true })\` கொடுக்க வேண்டும்.
- **\`helmet()\`:** Clickjacking, MIME-sniffing போன்றவற்றைத் தடுக்க security headers சேர்க்கும்.
- **\`morgan('dev')\`:** ஒவ்வொரு API request-இன் method, URL, status, response time-ஐ console-இல் log செய்யும்.`,
    keyTakeaways: [
      'CORS is enforced by browsers; configure exact allowed origins instead of wildcard * when credentials: true.',
      'helmet() adds essential HTTP security headers in one line.',
      'Use morgan("dev") in development and concise structured logs in production.',
      'Never use origin: "*" alongside credentials: true (browsers reject it).',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Multi-Origin CORS Whitelist',
        language: 'javascript',
        code: `const allowed = ['http://localhost:5173', 'https://msr-learning-portal.vercel.app'];\nconst corsOptions = {\n  origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('CORS blocked'))),\n  credentials: true,\n};\nconsole.log('CORS whitelist configured for', allowed.length, 'origins');`,
        expectedOutput: 'CORS whitelist configured for 2 origins',
        explanation: 'Safely allows credentials across local dev and production Vercel domain.',
      },
      {
        title: 'Program 2: Security & Logging Middleware Order',
        language: 'javascript',
        code: `// app.use(helmet());\n// app.use(cors(corsOptions));\n// app.use(morgan('dev'));`,
        expectedOutput: 'Applies security headers, CORS, and HTTP logging before routes.',
        explanation: 'Standard Express app.js security stack.',
      },
    ],
    quiz: [
      { q: 'What happens if you set origin: "*" and credentials: true in CORS?', opts: ['Works everywhere', 'Browsers reject the response for security', 'Disables HTTPS', 'Deletes cookies'], a: 1 },
      { q: 'Which HTTP method does a browser send for a CORS preflight check?', opts: ['GET', 'HEAD', 'OPTIONS', 'TRACE'], a: 2 },
      { q: 'What does helmet() add to Express responses?', opts: ['JSON body', 'Security HTTP headers', 'JWT tokens', 'Database indexes'], a: 1 },
      { q: 'What is morgan used for in Express?', opts: ['Password hashing', 'HTTP request logging', 'Schema validation', 'File uploads'], a: 1 },
      { q: 'Who enforces CORS policies?', opts: ['Postman', 'Web Browsers', 'MongoDB', 'curl'], a: 1 },
    ],
  },
  70: {
    title: 'API Documentation with Swagger / OpenAPI',
    language: 'javascript',
    overview: 'Document REST APIs using OpenAPI 3.0 YAML/JSON specs and serve interactive Swagger UI (/api-docs) so frontend devs and QA can test endpoints directly.',
    tamilNotesMarkdown: `### 1. Swagger / OpenAPI Documentation
- **OpenAPI 3.0:** உங்கள் API endpoints, request body, status codes, மற்றும் Bearer JWT auth அனைத்தையும் தரப்படுத்தப்பட்ட JSON/YAML format-இல் ஆவணப்படுத்தும்.
- **Swagger UI:** \`/api-docs\` route-இல் interactive documentation காட்டி "Try it out" மூலம் test செய்ய உதவும்.`,
    keyTakeaways: [
      'OpenAPI 3.0 provides a language-agnostic contract between backend and frontend teams.',
      'Document request schemas, query params, response examples, and securitySchemes (BearerAuth).',
      'Serve interactive docs with swagger-ui-express at /api-docs.',
      'Keep OpenAPI specs in sync with Zod validation schemas.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Minimal OpenAPI 3.0 Spec Object',
        language: 'javascript',
        code: `export const openApiSpec = {\n  openapi: '3.0.0',\n  info: { title: 'MSR Portal API', version: '1.0.0' },\n  paths: {\n    '/api/v1/health': { get: { summary: 'Health check', responses: { 200: { description: 'OK' } } } },\n  },\n};\nconsole.log(openApiSpec.openapi, Object.keys(openApiSpec.paths));`,
        expectedOutput: "3.0.0 ['/api/v1/health']",
        explanation: 'Valid OpenAPI 3.0 specification object.',
      },
      {
        title: 'Program 2: Bearer JWT Security Scheme',
        language: 'javascript',
        code: `const securitySchemes = { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } };`,
        expectedOutput: 'Enables the "Authorize" padlock button in Swagger UI.',
        explanation: 'Lets developers test protected endpoints in Swagger UI.',
      },
    ],
    quiz: [
      { q: 'What standard format powers Swagger UI?', opts: ['GraphQL', 'OpenAPI Specification (OAS)', 'SOAP', 'CSV'], a: 1 },
      { q: 'Which OpenAPI section defines JWT Bearer authentication?', opts: ['paths', 'components.securitySchemes', 'servers', 'tags'], a: 1 },
      { q: 'What does Swagger UI let developers do in the browser?', opts: ['Edit CSS', 'Inspect schemas and execute live "Try it out" API requests', 'Deploy to AWS', 'Run SQL migrations'], a: 1 },
      { q: 'Which top-level key holds endpoint definitions in OpenAPI?', opts: ['routes', 'paths', 'endpoints', 'urls'], a: 1 },
      { q: 'Why document 400 and 401 responses alongside 200?', opts: ['So frontend handles error shapes accurately', 'Required by Vite', 'Makes API faster', 'Disables CORS'], a: 0 },
    ],
  },
  71: {
    title: 'Connecting React Frontend to Express Backend (Axios)',
    language: 'javascript',
    overview: 'Create a centralized Axios instance (baseURL, withCredentials, request/response interceptors), configure Vite dev proxy for /api, and connect React UI to live Express endpoints.',
    tamilNotesMarkdown: `### 1. React + Express Integration (Axios)
- **Axios Instance:** \`axios.create({ baseURL: '/api/v1', withCredentials: true })\` என ஒரே இடத்தில் configure செய்யுங்கள்.
- **Vite Dev Proxy:** \`vite.config.js\`-இல் \`'/api': 'http://localhost:5000'\` சேர்த்தால் local dev-இலும் production-இலும் ஒரே \`/api/v1/...\` relative URL வேலை செய்யும்!`,
    keyTakeaways: [
      'Use one shared Axios instance with baseURL: "/api/v1" and withCredentials: true.',
      'Configure Vite server.proxy for /api so dev and production share identical relative URLs.',
      'Attach Authorization: Bearer <token> automatically via Axios request interceptors.',
      'Extract clean server error messages in a response interceptor.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Centralized Axios Client',
        language: 'javascript',
        code: `import axios from 'axios';\nexport const api = axios.create({ baseURL: '/api/v1', withCredentials: true });\napi.interceptors.request.use((config) => {\n  const token = localStorage.getItem('accessToken');\n  if (token) config.headers.Authorization = \`Bearer \${token}\`;\n  return config;\n});`,
        expectedOutput: 'Automatically attaches Bearer token to all outgoing API requests.',
        explanation: 'Eliminates manual Authorization headers in every component.',
      },
      {
        title: 'Program 2: Vite Proxy Configuration',
        language: 'javascript',
        code: `// vite.config.js\n// server: { proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } } }`,
        expectedOutput: 'Proxies /api calls in dev to Express on port 5000 without CORS issues.',
        explanation: 'Matches Vercel production rewrite /api/(.*) -> server.',
      },
    ],
    quiz: [
      { q: 'Why set baseURL: "/api/v1" instead of "http://localhost:5000/api/v1"?', opts: ['Works seamlessly in both Vite dev proxy and Vercel production', 'Faster JSON', 'Required by React', 'Disables HTTPS'], a: 0 },
      { q: 'What does withCredentials: true enable in Axios?', opts: ['Sending/receiving httpOnly cookies across requests', 'Encrypting body', 'Auto-retrying 500s', 'Caching HTML'], a: 0 },
      { q: 'Where should the Authorization Bearer header be attached once for all calls?', opts: ['In index.html', 'In an Axios request interceptor', 'In CSS', 'In package.json'], a: 1 },
      { q: 'What does Vite server.proxy solve during local development?', opts: ['Forwards /api requests to localhost:5000 cleanly', 'Builds Docker images', 'Runs Prisma', 'Generates PDFs'], a: 0 },
      { q: 'Where does Axios put the parsed JSON body from a response?', opts: ['response.body', 'response.data', 'response.json()', 'response.payload'], a: 1 },
    ],
  },
  72: {
    title: 'Month 3 Major Lab: Full CRUD REST API + Swagger Docs',
    language: 'javascript',
    overview: 'Ship P11: a production-structured MVC Express REST API with Zod validation, helmet/cors/morgan, centralized error handling, OpenAPI/Swagger UI docs, and React Axios integration.',
    tamilNotesMarkdown: `### 1. Month 3 Major Lab (P11): Full CRUD REST API + Swagger + React
- **Architecture:** Routes -> Controllers -> Services -> Validation (Zod) -> Centralized Error Handler.
- **Docs & Security:** \`helmet()\`, \`cors()\`, \`morgan()\`, Swagger \`/api-docs\`.
- **Frontend:** React UI connected via Axios instance with Loading, Error, and Create/Edit/Delete flows.`,
    keyTakeaways: [
      'Demonstrates full Month 3 mastery: layered Express MVC + Zod + Swagger + React Axios.',
      'Test every endpoint in both Swagger UI and the React frontend.',
      'Ensure consistent { success, message, data } API envelopes across all routes.',
      'Verify zero unhandled promise rejections and clean 400/404 responses.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Complete App Middleware Pipeline',
        language: 'javascript',
        code: `// helmet -> cors -> express.json -> morgan -> /api/v1/health -> /api-docs -> /api/v1/resources -> notFound -> errorHandler\nconsole.log('Month 3 MVC Express pipeline verified');`,
        expectedOutput: 'Month 3 MVC Express pipeline verified',
        explanation: 'Ordered production Express middleware stack.',
      },
      {
        title: 'Program 2: Frontend CRUD Service Wrapper',
        language: 'javascript',
        code: `// export const resourceApi = {\n//   list: (params) => api.get('/resources', { params }).then(r => r.data),\n//   create: (body) => api.post('/resources', body).then(r => r.data),\n//   remove: (id) => api.delete(\`/resources/\${id}\`).then(r => r.data),\n// };`,
        expectedOutput: 'Clean typed API service layer for React components.',
        explanation: 'Decouples Axios calls from UI JSX.',
      },
    ],
    quiz: [
      { q: 'In what order should routes and errorHandler be mounted in app.js?', opts: ['errorHandler first, routes last', 'Routes first, notFoundHandler and errorHandler last', 'Doesn’t matter', 'CORS last'], a: 1 },
      { q: 'What is the benefit of separating Services from Controllers?', opts: ['Test business logic cleanly without HTTP req/res', 'Faster CSS', 'Smaller HTML', 'No package.json needed'], a: 0 },
      { q: 'Which route serves interactive OpenAPI documentation?', opts: ['/api-docs', '/favicon.ico', '/robots.txt', '/dist'], a: 0 },
      { q: 'What HTTP status should a valid DELETE endpoint return?', opts: ['404', '200 or 204', '500', '301'], a: 1 },
      { q: 'How does React connect cleanly to the Express API in dev & prod?', opts: ['Axios baseURL "/api/v1" + Vite proxy / Vercel rewrite', 'Hardcoded IP address', 'Inline SQL', 'FTP'], a: 0 },
    ],
  },
};
