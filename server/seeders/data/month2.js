export const MONTH2_DAYS = {
  25: {
    title: 'ES6+ Destructuring, Spread/Rest & Template Literals',
    language: 'javascript',
    overview: 'Write concise, expressive modern JavaScript using object/array destructuring, default values, spread (...) for immutable cloning, rest parameters, and multi-line template literals.',
    tamilNotesMarkdown: `### 1. ES6+ Destructuring, Spread & Rest
- **Destructuring:** \`const { name, role = 'student' } = user;\` மற்றும் \`const [first, second] = items;\` மூலம் values-ஐ எளிதாகப் பிரிக்கலாம்.
- **Spread (\`...\`)**: Array/Object-ஐ mutate செய்யாமல் copy & merge செய்ய: \`const updated = { ...user, xp: user.xp + 50 };\`.
- **Rest (\`...args\`):** பல arguments-ஐ ஒரே array-ஆகப் பெற: \`function sum(...nums) {}\`.`,
    keyTakeaways: [
      'Destructuring extracts properties or array items cleanly in a single statement.',
      'Use spread (...) for shallow immutable updates in React state and reducers.',
      'Rest parameters (...args) collect remaining arguments into a real Array.',
      'Template literals support multi-line strings and ${expression} interpolation.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Immutable User Update with Spread & Destructuring',
        language: 'javascript',
        code: `const user = { name: 'Karthik', role: 'student', xp: 100 };\nconst updated = { ...user, xp: user.xp + 50 };\nconst { name, xp } = updated;\nconsole.log(\`\${name} now has \${xp} XP\`);`,
        expectedOutput: 'Karthik now has 150 XP',
        explanation: 'Updates xp without mutating the original user object.',
      },
      {
        title: 'Program 2: Rest Parameters Sum',
        language: 'javascript',
        code: `const sumAll = (...nums) => nums.reduce((acc, n) => acc + n, 0);\nconsole.log(sumAll(10, 20, 30, 40));`,
        expectedOutput: '100',
        explanation: 'Uses rest parameters to accept any number of numeric arguments.',
      },
    ],
    quiz: [
      { q: 'What does const { a, b = 10 } = { a: 5 } set b to?', opts: ['undefined', 'null', '10', '5'], a: 2 },
      { q: 'Which operator creates a shallow copy of an array: [...arr]?', opts: ['Rest', 'Spread', 'Ternary', 'Nullish'], a: 1 },
      { q: 'Where must a rest parameter appear in a function signature?', opts: ['First', 'Middle', 'Last', 'Anywhere'], a: 2 },
      { q: 'Which character wraps a template literal?', opts: ["Single quote '", 'Double quote "', 'Backtick `', 'Slash /'], a: 2 },
      { q: 'Does { ...obj } perform a deep clone of nested objects?', opts: ['Yes', 'No, shallow copy only', 'Only for arrays', 'Throws error'], a: 1 },
    ],
  },
  26: {
    title: 'Functional Array Methods (map, filter, reduce, find)',
    language: 'javascript',
    overview: 'Transform, filter, search, and aggregate data declaratively without mutating source arrays using map(), filter(), find(), some(), every(), and reduce().',
    tamilNotesMarkdown: `### 1. Functional Array Methods
- **\`map()\`:** ஒவ்வொரு item-ஐயும் மாற்றி அதே நீளமுள்ள புதிய array தரும் (React list rendering-இன் அடிப்படை!).
- **\`filter()\`:** Condition true ஆகும் items-ஐ மட்டும் தேர்ந்தெடுத்து புதிய array தரும்.
- **\`find()\`:** Condition பொருந்தும் **முதல் item**-ஐ மட்டும் தரும்.
- **\`reduce()\`:** முழு array-ஐயும் ஒரே value-ஆக (எ.கா. total price) சுருக்கப் பயன்படுகிறது.`,
    keyTakeaways: [
      'map(), filter(), and reduce() do not mutate the original array.',
      'Use map() for 1-to-1 transformations and filter() for subset selection.',
      'find() returns the first matching element (or undefined), stopping early.',
      'reduce((acc, item) => ..., initialValue) always needs an explicit initial value for safety.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Filter Passed Students & Map Names',
        language: 'javascript',
        code: `const students = [\n  { name: 'Anu', score: 85 },\n  { name: 'Bala', score: 42 },\n  { name: 'Divya', score: 91 },\n];\nconst passed = students.filter(s => s.score >= 50).map(s => s.name);\nconsole.log(passed);`,
        expectedOutput: "['Anu', 'Divya']",
        explanation: 'Chains filter and map declaratively without mutating students.',
      },
      {
        title: 'Program 2: Cart Total with reduce()',
        language: 'javascript',
        code: `const cart = [{ price: 499, qty: 2 }, { price: 299, qty: 1 }];\nconst total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);\nconsole.log('Total:', total);`,
        expectedOutput: 'Total: 1297',
        explanation: 'Aggregates line-item totals starting from initial accumulator 0.',
      },
    ],
    quiz: [
      { q: 'Which method transforms every item and returns a new array of the same length?', opts: ['filter', 'map', 'find', 'forEach'], a: 1 },
      { q: 'What does forEach() return?', opts: ['New array', 'undefined', 'Number', 'Boolean'], a: 1 },
      { q: 'Which method returns the first matching object rather than an array?', opts: ['filter', 'find', 'map', 'reduce'], a: 1 },
      { q: 'Why pass an initial value (e.g. 0) to reduce()?', opts: ['Prevents errors on empty arrays', 'Required by CSS', 'Mutates array', 'Makes it async'], a: 0 },
      { q: 'Which method checks if at least one item passes a test?', opts: ['every', 'some', 'map', 'includes'], a: 1 },
    ],
  },
  27: {
    title: 'ES Modules (import/export) & Clean Code Organization',
    language: 'javascript',
    overview: 'Split growing codebases into focused ES modules using named exports, default exports, barrel files, and <script type="module">.',
    tamilNotesMarkdown: `### 1. ES Modules (\`import\` / \`export\`)
- **Named Export:** \`export const API_URL = '...';\` -> இறக்குமதி செய்ய \`import { API_URL } from './config.js';\`.
- **Default Export:** ஒரு file-இல் ஒரே ஒரு \`export default function App() {}\` இருக்கலாம்.
- **நன்மை:** பெரிய code-ஐ \`utils/\`, \`services/\`, \`components/\` எனச் சிறிய files-ஆகப் பிரித்துப் பராமரிக்கலாம்.`,
    keyTakeaways: [
      'A module can have many named exports and at most one default export.',
      'ES Modules run in strict mode automatically and have module-level scope.',
      'In browsers, load entry scripts with <script type="module" src="./main.js"></script>.',
      'Group related helpers into focused files (utils, api, ui) for maintainability.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Named & Default Export Pattern',
        language: 'javascript',
        code: `// mathUtils.js\nexport const PI = 3.14159;\nexport function area(r) { return Number((PI * r * r).toFixed(2)); }\nexport default function circumference(r) { return Number((2 * PI * r).toFixed(2)); }\nconsole.log(area(5), circumference(5));`,
        expectedOutput: '78.54 31.42',
        explanation: 'Illustrates combining named and default exports in one ES module.',
      },
      {
        title: 'Program 2: Importing with Aliases',
        language: 'javascript',
        code: `// Example ESM import pattern:\n// import calcCirc, { area as circleArea } from './mathUtils.js';\nconst formatted = 'ESM supports alias renaming via as';\nconsole.log(formatted);`,
        expectedOutput: 'ESM supports alias renaming via as',
        explanation: 'Shows how "as" resolves naming collisions across modules.',
      },
    ],
    quiz: [
      { q: 'How many default exports can a single ES module file have?', opts: ['Unlimited', 'At most 1', 'Exactly 2', 'None'], a: 1 },
      { q: 'How must named exports be imported?', opts: ['Without braces', 'Inside curly braces { }', 'Using require()', 'Via global window'], a: 1 },
      { q: 'Which HTML attribute enables ES module imports in the browser?', opts: ['defer="module"', 'type="module"', 'esm="true"', 'async="esm"'], a: 1 },
      { q: 'What mode do ES modules execute in automatically?', opts: ['Sloppy mode', 'Strict mode', 'Quirks mode', 'Debug mode'], a: 1 },
      { q: 'How do you rename a named import to avoid collision?', opts: ['import { x -> y }', 'import { x as y }', 'import { x = y }', 'import { y: x }'], a: 1 },
    ],
  },
  28: {
    title: 'Sync vs Async JS, Callbacks & Promises',
    language: 'javascript',
    overview: 'Understand single-threaded execution, the Event Loop & microtask queue, callback hell, and how Promises (pending, fulfilled, rejected) + Promise.all() tame async flows.',
    tamilNotesMarkdown: `### 1. Sync vs Async JS & Promises
- **Single-Threaded + Event Loop:** JS ஒரு நேரத்தில் ஒரு வேலையே செய்யும்; ஆனால் \`setTimeout\`, \`fetch\` போன்றவற்றை Web APIs மூலம் பின்னணியில் முடித்து Callback/Microtask queue வழியாக இயக்கும்.
- **Promise States:** \`pending\` -> \`fulfilled\` (\`.then()\`) அல்லது \`rejected\` (\`.catch()\`).
- **\`Promise.all([p1, p2])\`:** பல async வேலைகளை ஒரே நேரத்தில் (parallel) இயக்கப் பயன்படுகிறது.`,
    keyTakeaways: [
      'JavaScript executes synchronous code on the Call Stack and schedules async callbacks via the Event Loop.',
      'Promises have three states: pending, fulfilled, and rejected.',
      'Microtasks (.then / await) run before macrotasks (setTimeout) after the call stack clears.',
      'Promise.all() runs independent promises concurrently and rejects if any one fails.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Wrapping setTimeout in a Promise',
        language: 'javascript',
        code: `const delay = (ms) => new Promise((resolve) => setTimeout(() => resolve(\`Done in \${ms}ms\`), ms));\ndelay(50).then((msg) => console.log(msg));`,
        expectedOutput: 'Done in 50ms',
        explanation: 'Creates a reusable Promise-based delay helper.',
      },
      {
        title: 'Program 2: Parallel Execution with Promise.all',
        language: 'javascript',
        code: `Promise.all([Promise.resolve('Users'), Promise.resolve('Courses')])\n  .then(([u, c]) => console.log('Loaded:', u, '&', c));`,
        expectedOutput: 'Loaded: Users & Courses',
        explanation: 'Fetches independent resources concurrently.',
      },
    ],
    quiz: [
      { q: 'What are the three states of a Promise?', opts: ['start, run, stop', 'pending, fulfilled, rejected', 'open, closed, error', 'init, wait, done'], a: 1 },
      { q: 'Which queue runs first after the call stack empties?', opts: ['Macrotask queue', 'Microtask queue', 'Render queue', 'Disk queue'], a: 1 },
      { q: 'Which method handles a rejected Promise?', opts: ['.then()', '.catch()', '.resolve()', '.map()'], a: 1 },
      { q: 'What does Promise.all([p1, p2]) do if p1 rejects?', opts: ['Ignores p1', 'Immediately rejects', 'Waits forever', 'Returns null'], a: 1 },
      { q: 'Which method always runs whether a Promise fulfilled or rejected?', opts: ['.finally()', '.done()', '.end()', '.complete()'], a: 0 },
    ],
  },
  29: {
    title: 'async/await, fetch() API & try/catch Error Handling',
    language: 'javascript',
    overview: 'Write clean asynchronous code using async/await, call REST APIs with fetch(), check response.ok explicitly (since fetch only rejects on network failure), and handle errors with try/catch.',
    tamilNotesMarkdown: `### 1. \`async\`/\`await\` & \`fetch()\` API
- **\`async\`/\`await\`:** Promise chaining-ஐ விடப் படிக்க எளிதானது. \`await\` ஒரு \`async\` function-க்குள் மட்டுமே வேலை செய்யும்.
- **\`fetch()\` Gotcha:** Server \`404\` அல்லது \`500\` கொடுத்தாலும் \`fetch()\` reject ஆகாது! எனவே கட்டாயம் \`if (!res.ok) throw new Error(...)\` சரிபார்க்க வேண்டும்.
- **\`try / catch / finally\`:** Network error-ஐப் பிடிக்க \`catch\`, loading spinner-ஐ நிறுத்த \`finally\` பயன்படுத்தவும்.`,
    keyTakeaways: [
      'async functions always return a Promise; await pauses execution until a Promise settles.',
      'fetch() does NOT reject on HTTP 404/500 — always check if (!res.ok) throw new Error(...).',
      'Wrap await calls in try/catch/finally to handle errors and clean up loading states.',
      'Use await Promise.all([...]) inside async functions to avoid unnecessary sequential waterfalls.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe JSON Fetch Helper',
        language: 'javascript',
        code: `async function fetchJson(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}\nconsole.log(typeof fetchJson);`,
        expectedOutput: 'function',
        explanation: 'Checks res.ok before parsing JSON so HTTP errors are caught properly.',
      },
      {
        title: 'Program 2: try/catch/finally Async Flow',
        language: 'javascript',
        code: `async function loadProfile() {\n  let loading = true;\n  try {\n    const data = await Promise.resolve({ name: 'MSR Student' });\n    console.log('Loaded:', data.name);\n  } catch (err) {\n    console.error(err.message);\n  } finally {\n    loading = false;\n  }\n}\nloadProfile();`,
        expectedOutput: 'Loaded: MSR Student',
        explanation: 'Ensures loading flag is reset in finally regardless of success or error.',
      },
    ],
    quiz: [
      { q: 'What does an async function always return?', opts: ['Undefined', 'A Promise', 'An Array', 'A String'], a: 1 },
      { q: 'Does fetch() automatically throw an error on HTTP 404?', opts: ['Yes', 'No, check res.ok manually', 'Only in POST', 'Only on localhost'], a: 1 },
      { q: 'Which block runs regardless of try success or catch error?', opts: ['else', 'finally', 'then', 'default'], a: 1 },
      { q: 'Where can the await keyword be used?', opts: ['Inside any sync function', 'Inside async functions / top-level ESM', 'Inside CSS', 'Only in for loops'], a: 1 },
      { q: 'What method parses a fetch Response body as JS object?', opts: ['res.text()', 'res.json()', 'res.object()', 'JSON.stringify(res)'], a: 1 },
    ],
  },
  30: {
    title: 'Mini Project Lab: API-Based Weather / Movie App',
    language: 'javascript',
    overview: 'Build P05: an interactive Weather/Movie search app using fetch(), async/await, loading/empty/error UI states, and clean DOM card rendering.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P05): API Weather / Movie App
- **3 Essential UI States:** Loading spinner -> Success results -> Empty/Error message.
- **URL Encoding:** Search query-ஐ \`encodeURIComponent(query)\` செய்து API URL-இல் சேர்க்கவும்.
- **Abort / Debounce:** பயனர் வேகமாக type செய்யும்போது தேவையற்ற API calls-ஐத் தவிர்க்கலாம்.`,
    keyTakeaways: [
      'Always render explicit Loading, Empty, and Error states for async API UIs.',
      'Use encodeURIComponent(query) when interpolating user search terms into URLs.',
      'Clear previous results before rendering a new search response.',
      'Disable the submit button while a fetch request is in flight.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Search URL Builder',
        language: 'javascript',
        code: `function buildSearchUrl(base, query) {\n  const clean = query.trim();\n  if (!clean) throw new Error('Enter a search term');\n  return \`\${base}?q=\${encodeURIComponent(clean)}\`;\n}\nconsole.log(buildSearchUrl('https://api.example.com/movies', 'Spider Man'));`,
        expectedOutput: 'https://api.example.com/movies?q=Spider%20Man',
        explanation: 'Safely trims and URL-encodes user search queries.',
      },
      {
        title: 'Program 2: Rendering Card Markup from API Data',
        language: 'javascript',
        code: `const movies = [{ title: 'Vikram', year: 2022 }, { title: 'Leo', year: 2023 }];\nconst labels = movies.map(m => \`\${m.title} (\${m.year})\`);\nconsole.log(labels.join(' | '));`,
        expectedOutput: 'Vikram (2022) | Leo (2023)',
        explanation: 'Maps API response objects into display strings.',
      },
    ],
    quiz: [
      { q: 'Why use encodeURIComponent(query) in a fetch URL?', opts: ['Compresses JSON', 'Escapes spaces and special characters safely', 'Adds auth headers', 'Caches response'], a: 1 },
      { q: 'Which three UI states should every async fetch page handle?', opts: ['Hover, Focus, Active', 'Loading, Error, Success/Empty', 'Header, Footer, Sidebar', 'GET, POST, PUT'], a: 1 },
      { q: 'Why disable the search button while fetching?', opts: ['Prevent duplicate concurrent requests', 'Increase speed', 'Save CSS', 'Clear localStorage'], a: 0 },
      { q: 'What should happen if the user submits an empty search input?', opts: ['Call API anyway', 'Show validation message and return early', 'Reload page', 'Throw unhandled error'], a: 1 },
      { q: 'Which method converts an API results array into DOM cards?', opts: ['reduce', 'map', 'pop', 'splice'], a: 1 },
    ],
  },
  31: {
    title: 'Why React? Virtual DOM, Vite Setup & Project Structure',
    language: 'javascript',
    overview: 'Understand why component-based UI libraries replaced manual DOM manipulation, how React Virtual DOM reconciliation works, and scaffold fast React apps with Vite.',
    tamilNotesMarkdown: `### 1. Why React? Virtual DOM & Vite
- **Manual DOM vs Declarative React:** Vanilla JS-இல் ஒவ்வொரு மாற்றத்திற்கும் DOM-ஐத் தேடி மாற்ற வேண்டும். React-இல் "State எப்படி இருக்கிறதோ, UI அப்படி இருக்கும்" எனக் கூறினால் போதும்!
- **Virtual DOM:** React நினைவகத்தில் ஒரு Virtual DOM வைத்து, மாறிய பகுதிகளை மட்டும் (diffing) உண்மையான DOM-இல் update செய்யும்.
- **Vite Setup:** \`npm create vite@latest my-app -- --template react\` — மிக வேகமான HMR (Hot Module Replacement) தருகிறது.`,
    keyTakeaways: [
      'React is declarative: describe the UI for a given state and React updates the DOM efficiently.',
      'Components are reusable, self-contained UI building blocks.',
      'Vite provides instant dev server startup and sub-second Hot Module Replacement (HMR).',
      'src/main.jsx mounts the root <App /> component into #root in index.html.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Minimal React Root Entry (main.jsx)',
        language: 'jsx',
        code: `import { StrictMode } from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode><App /></StrictMode>\n);`,
        expectedOutput: 'Mounts the React App inside #root with StrictMode development checks.',
        explanation: 'Standard React 18/19 Vite entry point.',
      },
      {
        title: 'Program 2: First Functional Component',
        language: 'jsx',
        code: `export default function WelcomeBanner() {\n  return (\n    <section className="p-6 bg-indigo-600 text-white rounded-xl">\n      <h1>Welcome to MSR React Track</h1>\n    </section>\n  );\n}`,
        expectedOutput: 'Renders a styled welcome banner component.',
        explanation: 'React components are PascalCase functions returning JSX.',
      },
    ],
    quiz: [
      { q: 'How must React component function names begin?', opts: ['lowercase', 'PascalCase (Capital letter)', 'underscore _', 'number'], a: 1 },
      { q: 'What is the Virtual DOM?', opts: ['A browser extension', 'An in-memory lightweight representation of the UI', 'A SQL database', 'A CSS preprocessor'], a: 1 },
      { q: 'Why do developers prefer Vite over Create React App?', opts: ['Much faster ESM dev server & HMR', 'Requires no Node.js', 'Replaces HTML', 'Built-in MongoDB'], a: 0 },
      { q: 'Which file mounts React into #root?', opts: ['index.css', 'main.jsx', 'package.json', 'vite.config.js'], a: 1 },
      { q: 'What does <StrictMode> do in development?', opts: ['Encrypts passwords', 'Highlights potential side-effect bugs', 'Minifies CSS', 'Deploys to Vercel'], a: 1 },
    ],
  },
  32: {
    title: 'JSX Syntax Rules, Expressions & Reusable Components',
    language: 'jsx',
    overview: 'Master JSX rules (single root / Fragment <></>, className instead of class, self-closing tags, camelCase attributes) and embed dynamic JavaScript expressions in curly braces {}.',
    tamilNotesMarkdown: `### 1. JSX Syntax Rules & Reusable Components
- **JSX என்றால் என்ன?** JavaScript-க்குள் HTML போல எழுத உதவும் syntax (Babel/Vite இதை \`React.createElement\` ஆக மாற்றும்).
- **முக்கிய விதிகள்:**
  1. ஒரே ஒரு root element அல்லது **Fragment \`<></>\`** இருக்க வேண்டும்.
  2. \`class\`-க்குப் பதிலாக **\`className\`**, \`for\`-க்குப் பதிலாக **\`htmlFor\`**.
  3. \`<img />\`, \`<input />\` போன்ற tags கட்டாயம் close செய்யப்பட வேண்டும்.
  4. \`{}\` உள்ளே JS expressions (ternary, variables, \`.map()\`) எழுதலாம்.`,
    keyTakeaways: [
      'JSX is syntactic sugar compiled to React.createElement() calls.',
      'Return a single parent element or React Fragment (<>...</>) from every component.',
      'Use className, htmlFor, and camelCase event props (onClick, onChange) in JSX.',
      'Curly braces {} accept JS expressions (values, ternaries, map), not statements like if/for.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: JSX Expressions & Fragment',
        language: 'jsx',
        code: `export function CourseHeader({ title, day }) {\n  return (\n    <>\n      <span className="badge">Day {day}</span>\n      <h2>{title.toUpperCase()}</h2>\n    </>\n  );\n}`,
        expectedOutput: 'Renders badge and uppercased heading without an extra wrapper div.',
        explanation: 'Uses Fragment <> and {} expression interpolation.',
      },
      {
        title: 'Program 2: Reusable StatCard Component',
        language: 'jsx',
        code: `export function StatCard() {\n  const streak = 7;\n  return (\n    <div className="card">\n      <p>Current Streak: {streak} days</p>\n      <small>{streak >= 7 ? 'Warrior!' : 'Keep going!'}</small>\n    </div>\n  );\n}`,
        expectedOutput: 'Current Streak: 7 days — Warrior!',
        explanation: 'Shows conditional ternary expression inside JSX.',
      },
    ],
    quiz: [
      { q: 'Which attribute replaces HTML class in JSX?', opts: ['cssClass', 'className', 'styleClass', 'classList'], a: 1 },
      { q: 'What is <>...</> called in React?', opts: ['Portal', 'Fragment', 'Context', 'Wrapper'], a: 1 },
      { q: 'Which of these is valid inside JSX {}?', opts: ['if (x) {}', 'for (let i=0;;)', 'x > 0 ? "Yes" : "No"', 'while (true) {}'], a: 2 },
      { q: 'How must <img src="a.png"> be written in JSX?', opts: ['<img src="a.png">', '<img src="a.png" />', '<image src="a.png" />', '<img>a.png</img>'], a: 1 },
      { q: 'What does JSX compile into?', opts: ['Plain CSS', 'React.createElement() calls', 'SQL queries', 'HTML files'], a: 1 },
    ],
  },
  33: {
    title: 'Props, Children Prop & Component Composition',
    language: 'jsx',
    overview: 'Pass read-only data downward using props, destructure props with defaults, and build flexible wrapper layouts using the special children prop.',
    tamilNotesMarkdown: `### 1. Props & Component Composition
- **Props (Read-Only):** Parent component-லிருந்து Child component-க்கு data அனுப்பப் பயன்படுகிறது (Function arguments போல). Child component props-ஐ மாற்றக்கூடாது!
- **Destructuring:** \`function Button({ label, variant = 'primary' })\`.
- **\`children\` Prop:** \`<Card><h2>Title</h2></Card>\` என உள்ளே கொடுக்கும் JSX-ஐ \`({ children })\` மூலம் பெற்று render செய்யலாம்.`,
    keyTakeaways: [
      'Props flow one way (parent -> child) and must never be mutated by the child.',
      'Destructure props in function parameters with sensible default values.',
      'Use the children prop to build reusable Layout, Card, and Modal wrapper components.',
      'Composition (passing JSX as children/props) is preferred over inheritance in React.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Reusable Card with children Prop',
        language: 'jsx',
        code: `export function Card({ title, children }) {\n  return (\n    <div className="rounded-xl border p-5 bg-white">\n      <h3 className="font-bold mb-2">{title}</h3>\n      <div>{children}</div>\n    </div>\n  );\n}`,
        expectedOutput: 'Renders a titled card wrapping any nested JSX passed as children.',
        explanation: 'Classic React composition pattern using the special children prop.',
      },
      {
        title: 'Program 2: ActionButton with Default Prop',
        language: 'jsx',
        code: `export function ActionButton({ label, variant = 'primary', onClick }) {\n  return (\n    <button className={\`btn btn-\${variant}\`} onClick={onClick}>\n      {label}\n    </button>\n  );\n}`,
        expectedOutput: 'Renders a configurable button defaulting to primary styling.',
        explanation: 'Combines prop destructuring, default values, and event callback prop.',
      },
    ],
    quiz: [
      { q: 'Can a child component directly modify its own props?', opts: ['Yes', 'No, props are read-only', 'Only strings', 'Only numbers'], a: 1 },
      { q: 'Which prop holds JSX nested between opening and closing component tags?', opts: ['nested', 'inner', 'children', 'slot'], a: 2 },
      { q: 'In which direction does data flow via props in React?', opts: ['Child to Parent', 'Parent to Child (Top-down)', 'Bidirectional', 'Random'], a: 1 },
      { q: 'How do you pass a number 42 as a prop?', opts: ['count="42"', 'count={42}', 'count=(42)', 'count:[42]'], a: 1 },
      { q: 'What is component composition?', opts: ['Combining smaller components via props/children', 'Using class inheritance', 'Writing inline CSS', 'Creating global variables'], a: 0 },
    ],
  },
  34: {
    title: 'Conditional Rendering & Rendering Lists with key',
    language: 'jsx',
    overview: 'Render dynamic UI branches with ternary (? :) and && (avoiding 0 leak!), and render arrays using .map() with stable unique key props.',
    tamilNotesMarkdown: `### 1. Conditional Rendering & Lists with \`key\`
- **Ternary & \`&&\`:** \`{isLoggedIn ? <Dashboard /> : <Login />}\`. \`items.length > 0 && <List />\` (கவனம்: \`items.length && ...\` எழுதினால் \`0\` திரையில் தெரியும்!).
- **Lists with \`.map()\`:** \`{courses.map(c => <CourseCard key={c.id} course={c} />)}\`.
- **\`key\` ஏன் அவசியம்?** எந்த item மாறியது/நீக்கப்பட்டது என்பதை React துல்லியமாக அறிய stable unique \`id\` கொடுக்க வேண்டும் (array index-ஐத் தவிர்க்கவும்).`,
    keyTakeaways: [
      'Use ternary (? :) for if/else JSX and boolean && for conditional blocks.',
      'Convert counts to booleans (items.length > 0 && ...) so 0 is never rendered in UI.',
      'Always provide a stable unique key (like item.id) on elements returned by .map().',
      'Avoid using array index as key when list items can be reordered, added, or deleted.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe List & Empty State Rendering',
        language: 'jsx',
        code: `export function LessonList({ lessons }) {\n  if (lessons.length === 0) return <p>No lessons found.</p>;\n  return (\n    <ul>\n      {lessons.map((l) => (\n        <li key={l.id}>{l.dayNumber}: {l.title}</li>\n      ))}\n    </ul>\n  );\n}`,
        expectedOutput: 'Renders empty message or keyed list items.',
        explanation: 'Uses early-return empty guard and unique key={l.id}.',
      },
      {
        title: 'Program 2: Conditional Badge without 0 Leak',
        language: 'jsx',
        code: `export function UnreadBell({ count }) {\n  return (\n    <div>\n      <span>Alerts</span>\n      {count > 0 && <span className="badge">{count}</span>}\n    </div>\n  );\n}`,
        expectedOutput: 'Hides badge cleanly when count is 0.',
        explanation: 'Using count > 0 prevents React from rendering literal "0".',
      },
    ],
    quiz: [
      { q: 'What renders in JSX if count is 0 in {count && <Badge />}?', opts: ['Nothing', '0', 'false', 'null'], a: 1 },
      { q: 'Why does React require a key prop on .map() list items?', opts: ['For CSS styling', 'To track item identity across re-renders', 'For SEO', 'To sort automatically'], a: 1 },
      { q: 'What is the best value for key?', opts: ['Math.random()', 'Array index', 'Stable unique ID from data', 'Item title'], a: 2 },
      { q: 'Why is key={Math.random()} an anti-pattern?', opts: ['Unmounts and remounts every item on every render', 'Syntax error', 'Too short', 'Not allowed in JSX'], a: 0 },
      { q: 'Which JS method is standard for rendering arrays in JSX?', opts: ['forEach', 'map', 'reduce', 'splice'], a: 1 },
    ],
  },
  35: {
    title: 'Styling React Apps with Tailwind CSS',
    language: 'jsx',
    overview: 'Configure Tailwind CSS in Vite + React, build responsive component variants dynamically with template strings/clsx patterns, and organize reusable UI primitives.',
    tamilNotesMarkdown: `### 1. React + Tailwind CSS
- **Setup:** Vite-இல் \`@tailwindcss/vite\` அல்லது \`tailwind.config.js\` சேர்த்து \`index.css\`-இல் import செய்தால் அனைத்து React components-இலும் Tailwind classes வேலை செய்யும்.
- **Dynamic Variant Classes:** Props-க்கு ஏற்ப styles மாற்ற object lookup (\`const variants = { primary: 'bg-blue-600 text-white', ghost: 'bg-slate-100 text-slate-800' }\`) பயன்படுத்துங்கள்.`,
    keyTakeaways: [
      'Map component variant props to static Tailwind class strings so Purge/JIT keeps every class.',
      'Never construct partial class names dynamically (e.g., bg-${color}-500); write full class names.',
      'Combine Tailwind responsive prefixes (sm:, md:, lg:) directly inside reusable JSX components.',
      'Extract repeated multi-utility patterns into small React components rather than @apply.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Variant-Driven Badge Component',
        language: 'jsx',
        code: `const TONES = {\n  success: 'bg-emerald-100 text-emerald-800',\n  warning: 'bg-amber-100 text-amber-800',\n};\nexport function StatusBadge({ tone = 'success', label }) {\n  return <span className={\`px-2.5 py-1 rounded-full text-xs font-semibold \${TONES[tone]}\`}>{label}</span>;\n}`,
        expectedOutput: 'Renders emerald or amber pill badge with full Tailwind classes preserved.',
        explanation: 'Uses a lookup map with complete class strings for Tailwind JIT compatibility.',
      },
      {
        title: 'Program 2: Responsive Dashboard Grid Shell',
        language: 'jsx',
        code: `export function StatsGrid({ children }) {\n  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{children}</div>;\n}`,
        expectedOutput: '1 col mobile, 2 cols tablet, 4 cols desktop grid.',
        explanation: 'Reusable responsive layout wrapper.',
      },
    ],
    quiz: [
      { q: 'Why should you avoid `bg-${color}-500` in Tailwind?', opts: ['Tailwind scanner only detects complete class strings', 'Syntax error in JS', 'Breaks Flexbox', 'Slows down HTML'], a: 0 },
      { q: 'What is the recommended way to share Tailwind styles in React?', opts: ['Inline style={{}}', 'Reusable React components', '1000 @apply rules', 'Separate CSS files per button'], a: 1 },
      { q: 'Which class makes a flex container wrap items on smaller screens?', opts: ['flex-wrap', 'flex-break', 'wrap-items', 'grid-wrap'], a: 0 },
      { q: 'What does md:grid-cols-3 apply to?', opts: ['Mobile only', '768px and above', 'Print only', 'Dark mode'], a: 1 },
      { q: 'Which prop sets CSS classes on a React JSX element?', opts: ['class', 'className', 'tw', 'styles'], a: 1 },
    ],
  },
  36: {
    title: 'Hands-On React UI Lab: Component Library & Dashboard Card',
    language: 'jsx',
    overview: 'Build a cohesive mini UI kit in React (Navbar, StatCard, CourseCard, ModalShell, EmptyState) using props, children, conditional rendering, and Tailwind CSS.',
    tamilNotesMarkdown: `### 1. React UI Lab: Mini Component Library
- **Component Architecture:** \`components/ui/\` folder-க்குள் \`Button.jsx\`, \`Card.jsx\`, \`Badge.jsx\` மற்றும் \`DashboardCard.jsx\` உருவாக்குதல்.
- **Props API Design:** ஒவ்வொரு component-க்கும் தெளிவான props (\`title\`, \`value\`, \`icon\`, \`trend\`) கொடுத்து reuse செய்யலாம்.`,
    keyTakeaways: [
      'Design clean, predictable component prop APIs before writing JSX.',
      'Compose complex Dashboard Cards from smaller Badge, Icon, and Card primitives.',
      'Include an EmptyState component so lists look polished even with zero items.',
      'Keep presentational UI components stateless and easy to preview.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Metric DashboardCard Component',
        language: 'jsx',
        code: `export function DashboardCard({ title, value, delta }) {\n  return (\n    <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">\n      <p className="text-sm text-slate-500">{title}</p>\n      <p className="text-2xl font-bold mt-1">{value}</p>\n      {delta && <span className="text-xs text-emerald-600">{delta}</span>}\n    </div>\n  );\n}`,
        expectedOutput: 'Renders a clean KPI card with optional delta indicator.',
        explanation: 'Combines props, conditional rendering, and Tailwind styling.',
      },
      {
        title: 'Program 2: Reusable EmptyState Component',
        language: 'jsx',
        code: `export function EmptyState({ title = 'Nothing here yet', action }) {\n  return (\n    <div className="text-center py-12 border border-dashed rounded-xl">\n      <p className="text-slate-600 font-medium">{title}</p>\n      {action && <div className="mt-4">{action}</div>}\n    </div>\n  );\n}`,
        expectedOutput: 'Dashed empty-state box with optional CTA slot.',
        explanation: 'Passes JSX as an action prop for flexible call-to-action buttons.',
      },
    ],
    quiz: [
      { q: 'Where do reusable UI primitives typically live in a React project?', opts: ['src/components/ui/', 'public/', 'node_modules/', 'dist/'], a: 0 },
      { q: 'Can you pass a JSX element as a prop (e.g. action={<Button />})?', opts: ['Yes', 'No', 'Only strings', 'Only in class components'], a: 0 },
      { q: 'Why keep UI primitives stateless when possible?', opts: ['Easier to reuse across different pages', 'Required by Vite', 'Faster CSS', 'Prevents HTML'], a: 0 },
      { q: 'What is a prop API?', opts: ['The set of props a component accepts', 'A REST endpoint', 'A database table', 'A git branch'], a: 0 },
      { q: 'Which prop pattern gives callers fallback text automatically?', opts: ['Default parameter values', 'setTimeout', 'localStorage', 'eval'], a: 0 },
    ],
  },
  37: {
    title: 'useState Hook & Thinking in React State',
    language: 'jsx',
    overview: 'Add interactivity with useState(), understand asynchronous batched re-renders, use functional updater callbacks (prev => prev + 1), and update arrays/objects immutably.',
    tamilNotesMarkdown: `### 1. \`useState\` Hook & React State
- **State vs Normal Variable:** சாதாரண variable மாறினால் UI update ஆகாது; **\`useState\`** setter (\`setCount\`) அழைத்தால் மட்டுமே React component re-render ஆகும்.
- **Functional Update:** முந்தைய state-ஐச் சார்ந்து மாற்ற \`setCount(prev => prev + 1)\` பயன்படுத்துங்கள்.
- **Immutability:** Array/Object state-ஐ நேரடியாக \`push()\` செய்யாமல் \`setItems(prev => [...prev, newItem])\` எனப் புதிய copy கொடுக்கவும்.`,
    keyTakeaways: [
      'Calling a useState setter schedules a re-render with the new state value.',
      'Use functional updates setCount(prev => prev + 1) when the next state depends on the previous state.',
      'Never mutate state arrays or objects directly; always return a new copy.',
      'Hooks must be called at the top level of a React component, never inside loops or conditions.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Counter with Functional Updater',
        language: 'jsx',
        code: `import { useState } from 'react';\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>\n  );\n}`,
        expectedOutput: 'Increments count reliably on every click.',
        explanation: 'Uses functional state updater c => c + 1.',
      },
      {
        title: 'Program 2: Immutable Array State Add',
        language: 'jsx',
        code: `import { useState } from 'react';\nexport function TagAdder() {\n  const [tags, setTags] = useState(['React']);\n  const add = () => setTags(prev => [...prev, \`Tag-\${prev.length + 1}\`]);\n  return <button onClick={add}>Tags: {tags.length}</button>;\n}`,
        expectedOutput: 'Appends a new tag immutably using spread syntax.',
        explanation: 'Creates a new array reference so React detects the change.',
      },
    ],
    quiz: [
      { q: 'What does useState(0) return?', opts: ['A single number', 'A [state, setState] 2-element array', 'An object', 'A Promise'], a: 1 },
      { q: 'Why avoid tags.push("x"); setTags(tags);?', opts: ['Same array reference may skip re-render', 'Syntax error', 'Deletes array', 'Blocks events'], a: 0 },
      { q: 'When should you use setCount(prev => prev + 1)?', opts: ['When new state depends on previous state', 'Never', 'Only for strings', 'Only in useEffect'], a: 0 },
      { q: 'Where can Hooks be called?', opts: ['Inside if statements', 'Inside loops', 'At the top level of React components/custom hooks', 'In plain utils'], a: 2 },
      { q: 'What triggers a React component to re-render?', opts: ['Mutating a local let variable', 'Calling a state setter with a new value', 'console.log', 'CSS hover'], a: 1 },
    ],
  },
  38: {
    title: 'Controlled Inputs, Multi-Field Forms & State Updates',
    language: 'jsx',
    overview: 'Bind form inputs to React state via value + onChange, handle multi-field forms cleanly with a single object state using computed property names [e.target.name], and reset forms on submit.',
    tamilNotesMarkdown: `### 1. Controlled Inputs & Multi-Field Forms
- **Controlled Input:** Input-இன் \`value={name}\` மற்றும் \`onChange={(e) => setName(e.target.value)}\` இரண்டும் React state-ஆல் கட்டுப்படுத்தப்படும்.
- **Multi-Field Handler:** 5 inputs-க்கு 5 \`useState\` போடுவதற்குப் பதிலாக ஒரே \`form\` object state வைத்து \`setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))\` பயன்படுத்தலாம்!`,
    keyTakeaways: [
      'A controlled input gets its value from React state and updates it via onChange.',
      'Use computed property [e.target.name]: value to manage multi-field forms with one handler.',
      'For checkboxes, read e.target.checked instead of e.target.value.',
      'Always call e.preventDefault() in onSubmit to handle form data in React without page reload.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Multi-Field Login Form State',
        language: 'jsx',
        code: `import { useState } from 'react';\nexport function MiniForm() {\n  const [form, setForm] = useState({ email: '', password: '' });\n  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));\n  return <input name="email" value={form.email} onChange={handleChange} />;\n}`,
        expectedOutput: 'Updates form.email dynamically using input name attribute.',
        explanation: 'Scales cleanly to any number of named form inputs.',
      },
      {
        title: 'Program 2: Controlled Checkbox Toggle',
        language: 'jsx',
        code: `const [agree, setAgree] = useState(false);\n// <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />`,
        expectedOutput: 'Reads boolean e.target.checked for checkbox state.',
        explanation: 'Checkboxes bind to checked rather than value.',
      },
    ],
    quiz: [
      { q: 'Which two props make an <input type="text"> a controlled component?', opts: ['id and class', 'value and onChange', 'defaultValue and ref', 'name and type'], a: 1 },
      { q: 'Which event property holds a checkbox boolean state?', opts: ['e.target.value', 'e.target.checked', 'e.target.selected', 'e.target.active'], a: 1 },
      { q: 'What does [e.target.name]: e.target.value use?', opts: ['Array destructuring', 'Computed property name', 'Closure', 'Memoization'], a: 1 },
      { q: 'How do you reset a controlled form after submit?', opts: ['form.clear()', 'Reset state back to initial values', 'Reload window', 'Delete inputs'], a: 1 },
      { q: 'What happens if you pass value={state} without onChange?', opts: ['Input becomes read-only', 'Auto-updates anyway', 'Deletes state', 'Submits form'], a: 0 },
    ],
  },
  39: {
    title: 'Lifting State Up & Derived State Patterns',
    language: 'jsx',
    overview: 'Share state between sibling components by lifting it to their closest common parent, and avoid redundant state by computing derived values during render.',
    tamilNotesMarkdown: `### 1. Lifting State Up & Derived State
- **Lifting State Up:** இரண்டு sibling components ஒரே data-வைப் பகிர வேண்டுமெனில், அந்த state-ஐ அவற்றின் **பொதுவான Parent component**-க்கு உயர்த்தி props மூலம் பகிரவும்.
- **Derived State Anti-Pattern:** \`totalPrice\` அல்லது \`filteredItems\`-க்குத் தனி \`useState\` வைக்க வேண்டாம்! \`items\` state-லிருந்து render-போதே கணக்கிட்டு விடுங்கள்.`,
    keyTakeaways: [
      'Lift state to the closest common ancestor when two or more siblings need to stay in sync.',
      'Pass state down as props and state-updating callbacks back up as event props.',
      'Do not duplicate computable values in useState — compute derived state during render.',
      'Fewer useState variables mean fewer synchronization bugs.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Shared Search Filter (Lifted State)',
        language: 'jsx',
        code: `import { useState } from 'react';\nexport function CourseCatalog({ courses }) {\n  const [query, setQuery] = useState('');\n  const filtered = courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase()));\n  return <><input value={query} onChange={e => setQuery(e.target.value)} /><p>{filtered.length} matches</p></>;\n}`,
        expectedOutput: 'Computes filtered courses directly from query state without extra useState.',
        explanation: 'Combines lifted query state with derived filtered array.',
      },
      {
        title: 'Program 2: Derived Cart Summary',
        language: 'jsx',
        code: `function CartSummary({ items }) {\n  const subtotal = items.reduce((s, i) => s + i.price, 0);\n  return <p>Subtotal: Rs.{subtotal}</p>;\n}`,
        expectedOutput: 'Computes subtotal on render without redundant state.',
        explanation: 'Eliminates out-of-sync subtotal state bugs.',
      },
    ],
    quiz: [
      { q: 'Where should shared state between two sibling components live?', opts: ['In localStorage', 'In their closest common parent', 'In window global', 'In CSS'], a: 1 },
      { q: 'Should filteredItems be stored in its own useState?', opts: ['Yes always', 'No, derive it from items and query during render', 'Only in Redux', 'Only with refs'], a: 1 },
      { q: 'How does a child component update lifted parent state?', opts: ['Mutates props', 'Calls a callback function passed via props', 'Imports parent state', 'Uses DOM query'], a: 1 },
      { q: 'What bug does redundant derived state cause?', opts: ['Stale/out-of-sync UI values', 'Syntax errors', 'Network timeout', 'Broken CSS'], a: 0 },
      { q: 'What is "single source of truth" in React?', opts: ['Each piece of state lives in one place', 'One CSS file', 'One API route', 'One HTML tag'], a: 0 },
    ],
  },
  40: {
    title: 'useEffect Hook, Dependency Arrays & Cleanup',
    language: 'jsx',
    overview: 'Synchronize React components with external systems (timers, subscriptions, document title, AbortController) using useEffect, master dependency array rules, and write cleanup functions.',
    tamilNotesMarkdown: `### 1. \`useEffect\` Hook, Dependencies & Cleanup
- **3 Dependency Modes:**
  1. Array இல்லை: ஒவ்வொரு render-க்குப் பிறகும் இயங்கும்.
  2. \`[]\` (Empty array): Component mount ஆகும்போது **ஒரு முறை மட்டுமே** இயங்கும்.
  3. \`[id, query]\`: \`id\` அல்லது \`query\` மாறும்போது மட்டும் மீண்டும் இயங்கும்.
- **Cleanup Function:** \`return () => clearInterval(timer);\` — Memory leak-ஐத் தடுக்க component unmount ஆகும்போது அல்லது re-run ஆவதற்கு முன் இயங்கும்.`,
    keyTakeaways: [
      'useEffect runs after React commits updates to the DOM.',
      '[] runs once on mount; [dep] runs on mount and whenever dep changes.',
      'Always include every reactive value used inside useEffect in its dependency array.',
      'Return a cleanup function to clear timers, event listeners, or abort in-flight fetches.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Live Timer with Cleanup',
        language: 'jsx',
        code: `import { useEffect, useState } from 'react';\nexport function SessionTimer() {\n  const [sec, setSec] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => setSec(s => s + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n  return <span>{sec}s</span>;\n}`,
        expectedOutput: 'Increments every second and clears interval cleanly on unmount.',
        explanation: 'Prevents memory leaks and duplicate timers in StrictMode.',
      },
      {
        title: 'Program 2: Syncing Document Title',
        language: 'jsx',
        code: `useEffect(() => {\n  document.title = \`Day \${day} | MSR Portal\`;\n}, [day]);`,
        expectedOutput: 'Updates browser tab title whenever day changes.',
        explanation: 'Synchronizes external browser API with reactive prop/state.',
      },
    ],
    quiz: [
      { q: 'When does useEffect(..., []) run?', opts: ['Every render', 'Once after initial mount', 'Never', 'Before render'], a: 1 },
      { q: 'When does the cleanup function returned from useEffect run?', opts: ['Before next effect run and on unmount', 'Only on page reload', 'Before mount', 'Never'], a: 0 },
      { q: 'What causes an infinite loop in useEffect?', opts: ['Empty [] array', 'Updating a state inside useEffect that is in its own dependency array without guard', 'Using console.log', 'Returning cleanup'], a: 1 },
      { q: 'Why does React StrictMode run effects twice in dev?', opts: ['To expose missing cleanup functions', 'Bug in Vite', 'Slow network', 'Production requirement'], a: 0 },
      { q: 'What should be in the dependency array?', opts: ['Nothing', 'Every reactive prop/state read inside the effect', 'Only strings', 'CSS classes'], a: 1 },
    ],
  },
  41: {
    title: 'Fetching Data in React + Loading/Error/Empty States',
    language: 'jsx',
    overview: 'Fetch REST API data cleanly inside useEffect with AbortController race-condition protection, and render Loading skeletons, Error retry banners, and Empty states.',
    tamilNotesMarkdown: `### 1. Data Fetching in React
- **State Trio:** \`data\`, \`loading\`, \`error\` ஆகிய 3 states-ஐயும் நிர்வகிக்க வேண்டும்.
- **Race Condition & \`AbortController\`:** பயனர் வேகமாகப் பக்கங்களை மாற்றினால் பழைய API response புதியதை overwrite செய்யாமல் தடுக்க \`controller.abort()\` பயன்படுகிறது.
- **UI Polish:** Loading spinner/skeleton, Retry button, மற்றும் Empty state காட்டுங்கள்.`,
    keyTakeaways: [
      'Track loading, error, and data states explicitly for every async fetch.',
      'Use AbortController in useEffect cleanup to cancel stale in-flight requests.',
      'Never declare the useEffect callback itself as async; define an async function inside it.',
      'Provide a Retry button in the error state for resilient UX.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: AbortController Fetch Pattern',
        language: 'jsx',
        code: `useEffect(() => {\n  const ctrl = new AbortController();\n  (async () => {\n    try {\n      const res = await fetch('/api/v1/courses/catalog', { signal: ctrl.signal });\n      const json = await res.json();\n      setCourses(json.data || []);\n    } catch (e) {\n      if (e.name !== 'AbortError') setError(e.message);\n    } finally { setLoading(false); }\n  })();\n  return () => ctrl.abort();\n}, []);`,
        expectedOutput: 'Fetches catalog safely and aborts on unmount.',
        explanation: 'Industry-standard React fetch pattern preventing stale-state warnings.',
      },
      {
        title: 'Program 2: Guarding Loading & Error UI',
        language: 'jsx',
        code: `if (loading) return <p>Loading courses...</p>;\nif (error) return <p role="alert">Error: {error}</p>;\nif (!courses.length) return <p>No courses available.</p>;`,
        expectedOutput: 'Renders appropriate state before mapping data.',
        explanation: 'Clean early returns for Loading, Error, and Empty states.',
      },
    ],
    quiz: [
      { q: 'Why should useEffect(async () => ...) NOT be written directly?', opts: ['async functions return a Promise, not a cleanup function', 'Syntax error', 'Blocks Vite', 'Disables fetch'], a: 0 },
      { q: 'What does AbortController prevent in React data fetching?', opts: ['CSS flicker', 'Stale/out-of-order responses and memory leaks', 'CORS', 'JSON parsing'], a: 1 },
      { q: 'Which error name should be ignored when AbortController cancels a fetch?', opts: ['TypeError', 'AbortError', 'SyntaxError', 'RangeError'], a: 1 },
      { q: 'What ARIA role is helpful for an error alert banner?', opts: ['role="banner"', 'role="alert"', 'role="nav"', 'role="img"'], a: 1 },
      { q: 'When should loading be set to false?', opts: ['In finally block', 'Before fetch', 'Never', 'On click'], a: 0 },
    ],
  },
  42: {
    title: 'Mini Project Lab: Interactive Expense Tracker',
    language: 'jsx',
    overview: 'Build P06: an Interactive Expense Tracker in React featuring controlled add-expense form, category filter, derived totals, delete actions, and localStorage persistence via useEffect.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P06): Interactive Expense Tracker
- **Features:** Add expense (title, amount, category), Category filter, Total spent summary (derived state), Delete item, மற்றும் \`localStorage\` persistence.
- **Immutability:** \`Number(amount)\` ஆக convert செய்து சேமிக்கவும்; இல்லையென்றால் string concatenation (\`'100' + '50' = '10050'\`) நடக்கும்!`,
    keyTakeaways: [
      'Always convert numeric form inputs with Number() before storing or summing.',
      'Derive category totals and overall spend with reduce() during render.',
      'Sync expenses to localStorage inside a useEffect watching [expenses].',
      'Lazy-initialize useState(() => loadFromStorage()) so storage is read only once.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Lazy-Initialized Persisted Expenses Hook',
        language: 'jsx',
        code: `const [expenses, setExpenses] = useState(() => {\n  try { return JSON.parse(localStorage.getItem('expenses') || '[]'); } catch { return []; }\n});\nuseEffect(() => {\n  localStorage.setItem('expenses', JSON.stringify(expenses));\n}, [expenses]);`,
        expectedOutput: 'Restores saved expenses on mount and syncs changes automatically.',
        explanation: 'Combines lazy useState initializer with useEffect persistence.',
      },
      {
        title: 'Program 2: Derived Total & Category Filter',
        language: 'jsx',
        code: `const visible = category === 'All' ? expenses : expenses.filter(e => e.category === category);\nconst total = visible.reduce((sum, e) => sum + e.amount, 0);`,
        expectedOutput: 'Computes filtered list and total spend dynamically.',
        explanation: 'Zero extra state needed for filtering or totals.',
      },
    ],
    quiz: [
      { q: 'Why pass a function () => JSON.parse(...) to useState?', opts: ['Runs only on initial mount instead of every render', 'Makes it async', 'Required for strings', 'Prevents JSX'], a: 0 },
      { q: 'What happens if expense.amount stays a string during reduce?', opts: ['String concatenation instead of addition', 'Throws error', 'Rounds to 0', 'Deletes item'], a: 0 },
      { q: 'Which hook syncs expenses state to localStorage on change?', opts: ['useRef', 'useEffect', 'useMemo', 'useId'], a: 1 },
      { q: 'How do you delete an expense by id immutably?', opts: ['expenses.splice()', 'setExpenses(prev => prev.filter(e => e.id !== id))', 'delete expenses[0]', 'expenses.pop()'], a: 1 },
      { q: 'Should filteredExpenses have its own useState?', opts: ['Yes', 'No, compute it during render', 'Only in class components', 'Only with fetch'], a: 1 },
    ],
  },
  43: {
    title: 'Client-Side Routing with React Router (BrowserRouter, Routes)',
    language: 'jsx',
    overview: 'Build multi-page SPA navigation without full browser reloads using BrowserRouter, Routes, Route, Link, NavLink, and a 404 fallback route.',
    tamilNotesMarkdown: `### 1. React Router Basics
- **SPA Navigation:** \`<a href="/about">\` page-ஐ reload செய்யும்; ஆனால் React Router-இன் **\`<Link to="/about">\`** reload இல்லாமல் உடனடியாகப் பக்கத்தை மாற்றும்.
- **\`NavLink\`:** Active route-க்குத் தானாகவே active styling கொடுக்க \`({ isActive }) => ...\` பயன்படுகிறது.
- **404 Fallback:** \`<Route path="*" element={<NotFound />} />\`.`,
    keyTakeaways: [
      'Wrap the root app in <BrowserRouter> to enable client-side History API routing.',
      'Use <Link> and <NavLink> instead of <a> for internal SPA routes.',
      'Use <Route path="*" element={<NotFound />} /> as the catch-all 404 route.',
      'Configure SPA rewrites on Vercel/Nginx so direct URL refreshes serve index.html.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Basic Routes & 404 Fallback',
        language: 'jsx',
        code: `import { Routes, Route } from 'react-router-dom';\nexport function AppRoutes() {\n  return (\n    <Routes>\n      <Route path="/" element={<Home />} />\n      <Route path="/courses" element={<Courses />} />\n      <Route path="*" element={<NotFound />} />\n    </Routes>\n  );\n}`,
        expectedOutput: 'Maps /, /courses, and fallback * routes cleanly.',
        explanation: 'Declarative route matching in React Router v6/v7.',
      },
      {
        title: 'Program 2: Active NavLink Highlighting',
        language: 'jsx',
        code: `<NavLink to="/courses" className={({ isActive }) => isActive ? 'text-blue-600 font-bold' : 'text-slate-600'}>\n  Courses\n</NavLink>`,
        expectedOutput: 'Highlights active navigation link automatically.',
        explanation: 'Uses NavLink render-prop className.',
      },
    ],
    quiz: [
      { q: 'Why use <Link to="/login"> instead of <a href="/login"> in React?', opts: ['Avoids full page reload and preserves SPA state', 'Faster CSS', 'Required for SEO', 'Works without JS'], a: 0 },
      { q: 'Which component highlights the currently active route automatically?', opts: ['Link', 'NavLink', 'Route', 'Outlet'], a: 1 },
      { q: 'Which path matches unmatched URLs for a 404 page?', opts: ['/404', '/*', '*', '/error'], a: 2 },
      { q: 'Why do SPAs need server rewrite rules to index.html on Vercel?', opts: ['So direct URL refreshes resolve to the React router', 'To speed up images', 'To run SQL', 'To minify JS'], a: 0 },
      { q: 'Which component wraps all <Route> definitions?', opts: ['Routes', 'RouterView', 'SwitchBoard', 'Nav'], a: 0 },
    ],
  },
  44: {
    title: 'Dynamic Routes, useParams, useNavigate & Nested Layouts',
    language: 'jsx',
    overview: 'Build parameterized detail pages (/courses/:id), navigate programmatically after login/submit with useNavigate(), and share persistent Sidebars/Navbars via nested <Outlet /> layouts.',
    tamilNotesMarkdown: `### 1. Dynamic Routes & Nested Layouts
- **Dynamic Params:** \`<Route path="/courses/:courseId" element={<CourseDetail />} />\` -> \`const { courseId } = useParams();\`.
- **Programmatic Navigation:** Form submit ஆன பிறகு \`const navigate = useNavigate(); navigate('/dashboard');\`.
- **Nested Layouts (\`<Outlet />\`):** Sidebar மற்றும் Topbar மாறாமல், நடுவில் உள்ள page content மட்டும் மாற \`<Outlet />\` பயன்படுகிறது.`,
    keyTakeaways: [
      'Define dynamic segments with :paramName and read them via useParams().',
      'Use useNavigate() to redirect after async actions like login or form submission.',
      'Use nested <Route> wrappers with <Outlet /> to share Sidebar/Header shells across pages.',
      'Pass { replace: true } to navigate() on login redirects so Back does not return to login.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Reading Dynamic Route Parameter',
        language: 'jsx',
        code: `import { useParams, useNavigate } from 'react-router-dom';\nexport function LessonViewer() {\n  const { courseId, lessonId } = useParams();\n  const navigate = useNavigate();\n  return <button onClick={() => navigate(\`/courses/\${courseId}\`)}>Back to {lessonId}</button>;\n}`,
        expectedOutput: 'Reads courseId and lessonId from URL and navigates back cleanly.',
        explanation: 'Combines useParams and useNavigate.',
      },
      {
        title: 'Program 2: Shared Dashboard Shell with Outlet',
        language: 'jsx',
        code: `import { Outlet } from 'react-router-dom';\nexport function StudentLayout() {\n  return (\n    <div className="flex min-h-screen">\n      <aside className="w-64">Sidebar</aside>\n      <main className="flex-1 p-6"><Outlet /></main>\n    </div>\n  );\n}`,
        expectedOutput: 'Renders child route inside <main> while keeping Sidebar mounted.',
        explanation: 'Prevents re-mounting navigation shells on route changes.',
      },
    ],
    quiz: [
      { q: 'Which hook extracts :id from /users/:id?', opts: ['useLocation', 'useParams', 'useNavigate', 'useSearchParams'], a: 1 },
      { q: 'Which component renders the matched child route inside a parent layout?', opts: ['Slot', 'Outlet', 'Yield', 'Portal'], a: 1 },
      { q: 'What does navigate("/dashboard", { replace: true }) do?', opts: ['Opens new tab', 'Replaces current history entry so Back skips previous page', 'Reloads browser', 'Clears cookies'], a: 1 },
      { q: 'Which hook reads/updates ?q=react query strings?', opts: ['useParams', 'useSearchParams', 'useEffect', 'useRef'], a: 1 },
      { q: 'When should you use useNavigate instead of <Link>?', opts: ['Inside click/submit handlers after async logic', 'Always', 'For external URLs', 'In CSS'], a: 0 },
    ],
  },
  45: {
    title: 'useRef, useMemo, useCallback & Performance Basics',
    language: 'jsx',
    overview: 'Access DOM nodes directly (focus, scroll) and store mutable non-rendering values with useRef, and memoize expensive calculations or callbacks with useMemo and useCallback.',
    tamilNotesMarkdown: `### 1. \`useRef\`, \`useMemo\` & \`useCallback\`
- **\`useRef\`:** 1) Input box-க்கு focus கொடுக்க (\`inputRef.current.focus()\`), 2) Re-render இல்லாமல் value சேமிக்க (timer IDs).
- **\`useMemo\`:** கனமான கணக்கீடுகளை (filtering/sorting 10,000 rows) dependencies மாறும்போது மட்டுமே மீண்டும் இயக்க.
- **\`useCallback\`:** Child component (\`React.memo\`) தேவையின்றி re-render ஆகாமல் function reference-ஐ நிலையாக வைக்க.`,
    keyTakeaways: [
      'Mutating ref.current does NOT trigger a component re-render.',
      'Use useRef for DOM focus/scroll and storing timer IDs or previous values.',
      'Use useMemo to cache expensive derived computations across re-renders.',
      'Measure first with React DevTools Profiler before prematurely adding useMemo/useCallback everywhere.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Auto-Focusing Search Input with useRef',
        language: 'jsx',
        code: `import { useEffect, useRef } from 'react';\nexport function SearchBox() {\n  const inputRef = useRef(null);\n  useEffect(() => { inputRef.current?.focus(); }, []);\n  return <input ref={inputRef} placeholder="Search lessons..." />;\n}`,
        expectedOutput: 'Automatically focuses the search input on mount.',
        explanation: 'Attaches ref to DOM input and calls .focus() inside useEffect.',
      },
      {
        title: 'Program 2: Memoizing Filtered List with useMemo',
        language: 'jsx',
        code: `const visible = useMemo(\n  () => items.filter(i => i.title.toLowerCase().includes(query.toLowerCase())),\n  [items, query]\n);`,
        expectedOutput: 'Recomputes filter only when items or query changes.',
        explanation: 'Prevents re-filtering on unrelated parent state updates.',
      },
    ],
    quiz: [
      { q: 'Does updating ref.current cause a React re-render?', opts: ['Yes', 'No', 'Only in StrictMode', 'Only with numbers'], a: 1 },
      { q: 'Which hook caches the result of an expensive calculation?', opts: ['useRef', 'useMemo', 'useState', 'useId'], a: 1 },
      { q: 'Which hook caches a function reference between renders?', opts: ['useCallback', 'useMemo', 'useEffect', 'useContext'], a: 0 },
      { q: 'What is a common DOM use case for useRef?', opts: ['Managing API tokens', 'Calling .focus() or .scrollIntoView()', 'Replacing useState', 'Routing'], a: 1 },
      { q: 'Why avoid wrapping trivial expressions in useMemo?', opts: ['Adds memory/comparison overhead with no benefit', 'Throws error', 'Disables JSX', 'Breaks Vite'], a: 0 },
    ],
  },
  46: {
    title: 'Creating Custom Hooks for Reusable Logic',
    language: 'jsx',
    overview: 'Extract duplicated stateful logic (useLocalStorage, useDebounce, useFetch) into clean custom hooks starting with the "use" prefix.',
    tamilNotesMarkdown: `### 1. Custom Hooks
- **Custom Hook என்றால் என்ன?** \`use\` என்ற பெயரில் தொடங்கும் ஒரு JS function; உள்ளே \`useState\`, \`useEffect\` போன்ற React hooks-ஐப் பயன்படுத்தி reusable logic-ஐப் பகிரலாம்.
- **உதாரணங்கள்:** \`useLocalStorage\`, \`useDebounce\` (search typing delay), \`useFetch\`.
- ஒவ்வொரு component-உம் custom hook-ஐ அழைக்கும்போது அதற்குத் **தனி state instance** கிடைக்கும்!`,
    keyTakeaways: [
      'Custom hook names must start with "use" so React enforces Hook rules.',
      'Two components calling the same custom hook get completely independent state.',
      'useDebounce delays rapid state changes (like search inputs) to save API calls.',
      'Custom hooks keep UI components focused on presentation rather than boilerplate.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: useDebounce Custom Hook',
        language: 'jsx',
        code: `import { useEffect, useState } from 'react';\nexport function useDebounce(value, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(t);\n  }, [value, delay]);\n  return debounced;\n}`,
        expectedOutput: 'Emits the latest value only after user pauses typing for 300ms.',
        explanation: 'Classic production hook for search bars.',
      },
      {
        title: 'Program 2: useToggle Custom Hook',
        language: 'jsx',
        code: `import { useState, useCallback } from 'react';\nexport function useToggle(initial = false) {\n  const [value, setValue] = useState(initial);\n  const toggle = useCallback(() => setValue(v => !v), []);\n  return [value, toggle];\n}`,
        expectedOutput: 'Returns [boolean, toggleFn] for modals, drawers, and dropdowns.',
        explanation: 'Simplifies repetitive boolean toggle state.',
      },
    ],
    quiz: [
      { q: 'What naming convention is mandatory for custom React hooks?', opts: ['Starts with get', 'Starts with use', 'Starts with hook_', 'All caps'], a: 1 },
      { q: 'Do two components using useToggle() share the same state?', opts: ['Yes', 'No, each gets its own isolated state', 'Only if props match', 'Only in production'], a: 1 },
      { q: 'What problem does useDebounce solve for search inputs?', opts: ['Avoids firing an API request on every keystroke', 'Encrypts text', 'Adds CSS', 'Fixes 404s'], a: 0 },
      { q: 'Can a custom hook call other hooks like useState and useEffect?', opts: ['Yes', 'No', 'Only useState', 'Only useEffect'], a: 0 },
      { q: 'What can a custom hook return?', opts: ['Only arrays', 'Only objects', 'Any value, array, or object', 'Only JSX'], a: 2 },
    ],
  },
  47: {
    title: 'React Context API for Theme & Auth State',
    language: 'jsx',
    overview: 'Eliminate deep prop drilling by sharing global app state (Theme, Authenticated User, Language) via createContext, Context.Provider, and a typed/guarded useAuth() custom hook.',
    tamilNotesMarkdown: `### 1. React Context API
- **Prop Drilling Problem:** 4–5 levels கீழே இருக்கும் component-க்கு props அனுப்புவது சிரமம். Context API மூலம் நேரடியாகப் பகிரலாம்.
- **3 Steps:** 1) \`createContext()\`, 2) \`<AuthContext.Provider value={...}>\`, 3) Custom hook \`useAuth()\` inside \`useContext(AuthContext)\`.
- **எப்போது பயன்படுத்துவது?** Theme (Dark/Light), Auth User, Language போன்ற குறைந்த அதிர்வெண் மாற்றங்களுக்கு (low-frequency updates) சிறந்தது.`,
    keyTakeaways: [
      'Context avoids prop drilling for cross-cutting concerns like Auth, Theme, and Locale.',
      'Wrap useContext() in a custom hook (e.g. useAuth) that throws if used outside its Provider.',
      'Every consumer re-renders when the Context value reference changes — memoize Provider values.',
      'For high-frequency complex client state, prefer Zustand or Redux Toolkit.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: ThemeContext + Provider + Custom Hook',
        language: 'jsx',
        code: `import { createContext, useContext, useState } from 'react';\nconst ThemeContext = createContext(null);\nexport function ThemeProvider({ children }) {\n  const [dark, setDark] = useState(false);\n  return <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>{children}</ThemeContext.Provider>;\n}\nexport const useTheme = () => {\n  const ctx = useContext(ThemeContext);\n  if (!ctx) throw new Error('useTheme must be inside ThemeProvider');\n  return ctx;\n};`,
        expectedOutput: 'Provides global dark mode state and toggle helper safely.',
        explanation: 'Includes Provider boundary guard inside custom useTheme hook.',
      },
      {
        title: 'Program 2: Consuming Context in Navbar',
        language: 'jsx',
        code: `function ThemeSwitch() {\n  const { dark, toggle } = useTheme();\n  return <button onClick={toggle}>{dark ? 'Dark' : 'Light'}</button>;\n}`,
        expectedOutput: 'Reads and toggles theme from anywhere inside ThemeProvider.',
        explanation: 'Zero prop drilling required.',
      },
    ],
    quiz: [
      { q: 'What problem does React Context solve?', opts: ['Slow CSS', 'Prop drilling through intermediate components', 'SQL queries', 'Image compression'], a: 1 },
      { q: 'Which hook reads a Context value inside a component?', opts: ['useProvider', 'useContext', 'useGlobal', 'useStore'], a: 1 },
      { q: 'Why wrap useContext in a custom hook like useAuth()?', opts: ['Cleaner imports and throws clear error if Provider is missing', 'Required by Babel', 'Makes it async', 'Avoids JSX'], a: 0 },
      { q: 'What happens to consumers when Context value changes?', opts: ['Nothing', 'All consuming components re-render', 'Page reloads', 'LocalStorage clears'], a: 1 },
      { q: 'Which use case is ideal for Context API?', opts: ['Auth user & Dark/Light theme', '60fps animation coordinates', 'Every keystroke of a big table', 'Replacing local state'], a: 0 },
    ],
  },
  48: {
    title: 'Month 2 Major Lab: React Movie / Recipe Browser',
    language: 'jsx',
    overview: 'Ship P07: a multi-page React Movie/Recipe Browser combining Vite, Tailwind CSS, React Router dynamic routes, useDebounce search, custom hooks, Favorites Context + localStorage, and async loading/error states.',
    tamilNotesMarkdown: `### 1. Month 2 Major Lab (P07): React Movie / Recipe Browser
- **Full Month 2 Stack Integration:**
  - **Routing:** \`/\` (Browse + Search), \`/item/:id\` (Detail View), \`/favorites\` (Saved Items).
  - **Hooks:** \`useDebounce\` for search, \`useEffect\` + \`AbortController\` for API fetch, \`FavoritesContext\` + \`localStorage\`.
  - **UI States:** Loading skeleton, Error retry, Empty search results.`,
    keyTakeaways: [
      'Combines React Router, Context API, custom hooks, and async API fetching in one SPA.',
      'Debounce search queries to avoid redundant API calls while typing.',
      'Persist user favorites in Context backed by localStorage.',
      'Verify dynamic /item/:id navigation and browser refresh on Vercel.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Favorites Context Reducer Pattern',
        language: 'jsx',
        code: `const toggleFavorite = (item) => {\n  setFavs(prev => prev.some(f => f.id === item.id) ? prev.filter(f => f.id !== item.id) : [...prev, item]);\n};`,
        expectedOutput: 'Adds or removes an item from favorites immutably.',
        explanation: 'Powers bookmark/favorite toggles across browse and detail pages.',
      },
      {
        title: 'Program 2: Detail Route Lookup Guard',
        language: 'jsx',
        code: `if (loading) return <DetailSkeleton />;\nif (error || !item) return <ErrorBanner message={error || 'Item not found'} />;`,
        expectedOutput: 'Handles loading and 404 item states gracefully on /item/:id.',
        explanation: 'Prevents null-property crashes on direct detail URL visits.',
      },
    ],
    quiz: [
      { q: 'Which hook prevents firing an API search on every single keystroke?', opts: ['useDebounce', 'useRef', 'useId', 'useMemo'], a: 0 },
      { q: 'How should Favorites be shared between SearchPage and DetailPage?', opts: ['Context + localStorage', 'URL query only', 'window.favs', 'Separate unlinked states'], a: 0 },
      { q: 'Which route pattern opens a specific movie or recipe detail?', opts: ['/item', '/item/:id', '/item/*', '/detail?'], a: 1 },
      { q: 'What should render while API data is loading?', opts: ['Blank screen', 'Loading spinner or skeleton', '404 error', 'Alert popup'], a: 1 },
      { q: 'How do you check if an item is already in favorites?', opts: ['favs.some(f => f.id === item.id)', 'favs.indexOf(item)', 'favs == item', 'favs.join()'], a: 0 },
    ],
  },
};
