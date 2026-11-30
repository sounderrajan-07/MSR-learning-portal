export const MONTH1_WEEK34_DAYS = {
  13: {
    title: 'Intro to JS, Variables (let/const), Data Types & Console',
    language: 'javascript',
    overview: 'JavaScript brings interactivity to static HTML/CSS pages. Understand primitive types (string, number, boolean, undefined, null), block-scoped let/const declarations, typeof checks, and Chrome DevTools console debugging.',
    tamilNotesMarkdown: `### 1. JavaScript என்றால் என்ன? (Variables & Data Types)
- **Interactivity Engine:** HTML = எலும்புக்கூடு, CSS = தோற்றம், **JavaScript = மூளை & இயக்கம்**.
- **\`let\` vs \`const\`:** மாறக்கூடிய மதிப்புகளுக்கு \`let\` (எ.கா. score, count), மாறாத மதிப்புகளுக்கு \`const\` (எ.கா. API URL, taxRate) பயன்படுத்தவும். பழைய \`var\`-ஐத் தவிர்க்கவும்.
- **Primitive Data Types:** \`string\` ('MSR'), \`number\` (42, 3.14), \`boolean\` (true/false), \`undefined\`, \`null\`, \`bigint\`, \`symbol\`.
- **\`typeof\` & Console:** \`console.log()\`, \`console.table()\`, மற்றும் \`typeof value\` கொண்டு data type-ஐச் சரிபார்க்கலாம்.`,
    keyTakeaways: [
      'Prefer const by default and use let only when a variable needs reassignment.',
      'JavaScript has 7 primitive types: string, number, boolean, undefined, null, symbol, bigint.',
      'typeof null returns "object" (a well-known JS legacy quirk); check === null explicitly.',
      'Use console.log(), console.warn(), console.error(), and console.table() for fast debugging.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Student Profile Variables & Template Literal',
        language: 'javascript',
        code: `const portalName = 'MSR Learning Portal';\nlet completedDays = 13;\nconst isEnrolled = true;\ncompletedDays += 1;\nconsole.log(\`\${portalName} | Day: \${completedDays} | Active: \${isEnrolled}\`);`,
        expectedOutput: 'MSR Learning Portal | Day: 14 | Active: true',
        explanation: 'Demonstrates const vs let reassignment and ES6 template string interpolation.',
      },
      {
        title: 'Program 2: Inspecting Data Types with typeof',
        language: 'javascript',
        code: `const items = ['HTML', 144, true, undefined, null];\nfor (const item of items) {\n  console.log(item, '->', item === null ? 'null' : typeof item);\n}`,
        expectedOutput: 'HTML -> string, 144 -> number, true -> boolean, undefined -> undefined, null -> null',
        explanation: 'Shows typeof inspection and handling the typeof null === "object" quirk.',
      },
    ],
    quiz: [
      { q: 'Which keyword creates a block-scoped variable that cannot be reassigned?', opts: ['var', 'let', 'const', 'static'], a: 2 },
      { q: 'What does typeof null return in JavaScript?', opts: ['null', 'undefined', 'object', 'boolean'], a: 2 },
      { q: 'Which value represents a variable declared without an assigned value?', opts: ['null', 'undefined', 'NaN', 'false'], a: 1 },
      { q: 'Which console method displays arrays/objects as a structured table?', opts: ['console.log()', 'console.dir()', 'console.table()', 'console.group()'], a: 2 },
      { q: 'What is the result of typeof 42.5?', opts: ['float', 'decimal', 'number', 'bigint'], a: 2 },
    ],
  },
  14: {
    title: 'Operators, Expressions & Conditional Logic (if/else, switch)',
    language: 'javascript',
    overview: 'Master arithmetic, strict equality (=== vs ==), logical operators (&&, ||, !, ??), truthy/falsy coercion, if/else chains, ternary expressions, and switch statements for clean decision branching.',
    tamilNotesMarkdown: `### 1. Operators & Conditional Logic
- **Strict Equality (\`===\` vs \`==\`):** எப்போதும் \`===\` பயன்படுத்தவும். \`==\` type coercion செய்யும் (\`'5' == 5\` true ஆகும்), ஆனால் \`===\` value & type இரண்டையும் சரிபார்க்கும்.
- **Logical Operators:** \`&&\` (AND), \`||\` (OR), \`!\` (NOT), மற்றும் \`??\` (Nullish Coalescing - \`null\`/\`undefined\`-க்கு மட்டும் fallback).
- **Truthy & Falsy:** \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\` ஆகிய 6 மதிப்புகள் மட்டுமே falsy; மற்ற அனைத்தும் truthy.
- **\`if/else\` vs \`switch\` vs Ternary:** எளிய இரு-வழி முடிவுக்கு \`condition ? a : b\`, பல fixed cases-க்கு \`switch\` (மறக்காமல் \`break;\` சேர்க்கவும்).`,
    keyTakeaways: [
      'Always prefer strict equality (=== and !==) to avoid implicit type coercion bugs.',
      'The 6 falsy values in JS are false, 0, "", null, undefined, and NaN.',
      'Use nullish coalescing (??) when 0 or "" should be treated as valid values.',
      'Always include break (or return) in switch cases to prevent fall-through.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Grade Calculator with if/else',
        language: 'javascript',
        code: `function getGrade(score) {\n  if (score >= 90) return 'A+';\n  if (score >= 75) return 'A';\n  if (score >= 60) return 'B';\n  return 'Needs Practice';\n}\nconsole.log(getGrade(82), getGrade(55));`,
        expectedOutput: 'A Needs Practice',
        explanation: 'Uses early-return guard clauses for clean multi-branch grading.',
      },
      {
        title: 'Program 2: Role Access Switch & Nullish Coalescing',
        language: 'javascript',
        code: `const role = 'mentor';\nconst bonus = 0 ?? 50;\nswitch (role) {\n  case 'admin': console.log('Full Access'); break;\n  case 'mentor': console.log('Review Access, Bonus:', bonus); break;\n  default: console.log('Student Access');\n}`,
        expectedOutput: 'Review Access, Bonus: 0',
        explanation: 'Demonstrates ?? preserving 0 and switch branching with break.',
      },
    ],
    quiz: [
      { q: 'What is the result of 5 === "5"?', opts: ['true', 'false', 'TypeError', 'undefined'], a: 1 },
      { q: 'Which of these is a truthy value in JavaScript?', opts: ['0', '""', '"0"', 'NaN'], a: 2 },
      { q: 'What does 0 ?? 100 evaluate to?', opts: ['100', '0', 'null', 'true'], a: 1 },
      { q: 'What happens if you omit break in a switch case?', opts: ['SyntaxError', 'Throws exception', 'Execution falls through to next case', 'Exits function'], a: 2 },
      { q: 'Which operator is best for a concise 2-branch expression?', opts: ['switch', 'ternary (? :)', 'for..of', 'typeof'], a: 1 },
    ],
  },
  15: {
    title: 'Loops (for, while) & Iteration Patterns',
    language: 'javascript',
    overview: 'Automate repetitive tasks using for, while, do...while, and for...of loops, control iteration flow with break and continue, and solve classic accumulator and pattern problems.',
    tamilNotesMarkdown: `### 1. Loops & Iteration Patterns
- **\`for\` Loop:** எத்தனை முறை சுழல வேண்டும் என்று தெரிந்தால் \`for (let i = 0; i < n; i++)\` பயன்படுத்தவும்.
- **\`while\` Loop:** ஒரு condition true-ஆக இருக்கும் வரை தொடர \`while\` பயன்படுகிறது (infinite loop ஆகாமல் condition-ஐ update செய்ய வேண்டும்!).
- **\`for...of\`:** Array அல்லது String-இல் உள்ள ஒவ்வொரு item-ஐயும் எளிதாகப் படிக்கப் பயன்படுகிறது.
- **\`break\` & \`continue\`:** \`break\` loop-ஐ உடனே நிறுத்தும்; \`continue\` தற்போதைய iteration-ஐ மட்டும் skip செய்து அடுத்ததற்குச் செல்லும்.`,
    keyTakeaways: [
      'Use for loops when iteration count is known; use while when waiting on a condition.',
      'for...of iterates cleanly over values of arrays and strings without manual index tracking.',
      'break exits the loop immediately; continue skips only the current iteration.',
      'Always ensure loop termination conditions advance to prevent infinite loops.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Sum of Even Numbers (1 to 20)',
        language: 'javascript',
        code: `let sum = 0;\nfor (let i = 1; i <= 20; i++) {\n  if (i % 2 !== 0) continue;\n  sum += i;\n}\nconsole.log('Even Sum:', sum);`,
        expectedOutput: 'Even Sum: 110',
        explanation: 'Uses continue to skip odd numbers and accumulates even numbers.',
      },
      {
        title: 'Program 2: Countdown & First Match with break',
        language: 'javascript',
        code: `const scores = [45, 62, 88, 95, 70];\nfor (const s of scores) {\n  if (s >= 90) {\n    console.log('First Distinction:', s);\n    break;\n  }\n}`,
        expectedOutput: 'First Distinction: 95',
        explanation: 'Stops iterating immediately once the target threshold is found.',
      },
    ],
    quiz: [
      { q: 'Which loop always executes its body at least once?', opts: ['for', 'while', 'do...while', 'for...of'], a: 2 },
      { q: 'What does continue do inside a loop?', opts: ['Terminates the loop', 'Restarts from index 0', 'Skips to the next iteration', 'Throws an error'], a: 2 },
      { q: 'Which loop is cleanest for iterating array elements directly?', opts: ['for...of', 'do...while', 'switch', 'if'], a: 0 },
      { q: 'What causes an infinite while loop?', opts: ['Using const', 'Condition never becomes false', 'Using break', 'Empty array'], a: 1 },
      { q: 'How many times does for(let i=0; i<5; i++) run?', opts: ['4', '5', '6', '0'], a: 1 },
    ],
  },
  16: {
    title: 'Functions, Parameters, Return Values & Scope',
    language: 'javascript',
    overview: 'Write modular, reusable logic with function declarations, arrow functions, default parameters, return values, lexical scope, and closures.',
    tamilNotesMarkdown: `### 1. Functions & Scope
- **Function Declaration vs Arrow Function:** \`function add(a, b) { return a + b; }\` மற்றும் \`const add = (a, b) => a + b;\`.
- **Parameters vs Return:** Function உள்ளே அனுப்பும் மதிப்புகள் Parameters; \`return\` அந்த function-இன் வெளியீட்டைத் தந்து function-ஐ முடிக்கும்.
- **Default Parameters:** \`function greet(name = 'Student')\` மூலம் argument வராதபோது default மதிப்பு கொடுக்கலாம்.
- **Scope (Global vs Function vs Block):** \`let\`/\`const\` \`{ }\` block-க்குள் மட்டுமே அணுக முடியும்; Global variables-ஐக் குறைவாகப் பயன்படுத்துங்கள்.`,
    keyTakeaways: [
      'Functions encapsulate reusable logic; always return values instead of relying on global state.',
      'Arrow functions provide concise syntax and inherit lexical this from their enclosing scope.',
      'Default parameters prevent undefined bugs when optional arguments are omitted.',
      'Block scope (let/const) keeps variables isolated inside if/for blocks and functions.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Discount Price Arrow Function with Default Tax',
        language: 'javascript',
        code: `const calcTotal = (price, discountPct = 10, taxPct = 18) => {\n  const afterDiscount = price * (1 - discountPct / 100);\n  return Number((afterDiscount * (1 + taxPct / 100)).toFixed(2));\n};\nconsole.log(calcTotal(1000), calcTotal(1000, 20));`,
        expectedOutput: '1062 944',
        explanation: 'Combines default parameters, arrow functions, and pure numeric return values.',
      },
      {
        title: 'Program 2: Lexical Scope & Counter Closure',
        language: 'javascript',
        code: `function createCounter(start = 0) {\n  let count = start;\n  return () => ++count;\n}\nconst next = createCounter(10);\nconsole.log(next(), next());`,
        expectedOutput: '11 12',
        explanation: 'Inner arrow function retains access to count via closure.',
      },
    ],
    quiz: [
      { q: 'What does a function return if no return statement is executed?', opts: ['null', '0', 'undefined', 'false'], a: 2 },
      { q: 'Where are let and const variables accessible?', opts: ['Globally always', 'Inside their enclosing block {}', 'Only in switch', 'Across files automatically'], a: 1 },
      { q: 'Which syntax is a valid single-expression arrow function?', opts: ['const sq = x => x * x;', 'const sq = x -> x * x;', 'arrow sq(x) = x*x', 'fn sq(x) => x*x'], a: 0 },
      { q: 'What is a closure?', opts: ['A closed browser tab', 'A function remembering its lexical scope', 'A syntax error', 'A CSS property'], a: 1 },
      { q: 'When are default parameter values applied?', opts: ['When argument is 0', 'When argument is ""', 'When argument is undefined', 'Always'], a: 2 },
    ],
  },
  17: {
    title: 'Arrays, Objects & Basic Debugging in Chrome DevTools',
    language: 'javascript',
    overview: 'Model structured real-world data with arrays and objects, mutate safely using push/pop/slice/Object.keys, and inspect call stacks with Chrome DevTools breakpoints.',
    tamilNotesMarkdown: `### 1. Arrays & Objects + Chrome DevTools Debugging
- **Arrays (Ordered Lists):** \`const skills = ['HTML', 'CSS', 'JS'];\` — index \`0\`-லிருந்து தொடங்கும். \`push()\`, \`pop()\`, \`includes()\`, \`slice()\` முக்கியம்.
- **Objects (Key-Value Pairs):** \`const student = { name: 'Arun', day: 17 };\` — dot (\`student.name\`) அல்லது bracket (\`student['name']\`) மூலம் அணுகலாம்.
- **Object Utilities:** \`Object.keys(obj)\`, \`Object.values(obj)\`, \`Object.entries(obj)\`.
- **Chrome DevTools Breakpoints:** \`debugger;\` statement அல்லது Sources tab-இல் line number click செய்து step-by-step variable values-ஐப் பார்க்கலாம்.`,
    keyTakeaways: [
      'Arrays store ordered collections (0-indexed); objects store named key-value pairs.',
      'Use bracket notation obj[key] when the property name is stored in a dynamic variable.',
      'Object.keys(), Object.values(), and Object.entries() convert objects into iterable arrays.',
      'Use Chrome DevTools Sources breakpoints and Watch expressions instead of guessing bugs.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Student Course Object & Dynamic Lookup',
        language: 'javascript',
        code: `const student = { name: 'Priya', xp: 250, skills: ['HTML', 'CSS'] };\nstudent.skills.push('JavaScript');\nconsole.log(student.name, 'Skills:', student.skills.join(', '));\nconsole.log('Keys:', Object.keys(student));`,
        expectedOutput: 'Priya Skills: HTML, CSS, JavaScript',
        explanation: 'Demonstrates array mutation inside an object and Object.keys inspection.',
      },
      {
        title: 'Program 2: Array of Objects Summary',
        language: 'javascript',
        code: `const tasks = [\n  { title: 'HTML', done: true },\n  { title: 'JS Loops', done: false },\n];\nfor (const t of tasks) {\n  console.log(\`[\${t.done ? 'x' : ' '}] \${t.title}\`);\n}`,
        expectedOutput: '[x] HTML\n[ ] JS Loops',
        explanation: 'Models structured todo items as an array of objects.',
      },
    ],
    quiz: [
      { q: 'What is the index of the first element in a JavaScript array?', opts: ['1', '0', '-1', 'null'], a: 1 },
      { q: 'Which method adds an item to the end of an array?', opts: ['shift()', 'unshift()', 'push()', 'pop()'], a: 2 },
      { q: 'How do you access a property whose name is in variable key?', opts: ['obj.key', 'obj[key]', 'obj->key', 'obj::key'], a: 1 },
      { q: 'What does Object.keys({a: 1, b: 2}) return?', opts: ['[1, 2]', '["a", "b"]', '{"a","b"}', '2'], a: 1 },
      { q: 'Which JS statement pauses execution when DevTools is open?', opts: ['pause;', 'halt;', 'debugger;', 'stop;'], a: 2 },
    ],
  },
  18: {
    title: 'Mini Project Lab: Calculator & Number Guessing Game',
    language: 'javascript',
    overview: 'Integrate functions, loops, conditionals, input validation, and Math.random() to build two interactive Month 1 Week 3 mini-projects: a Modular Calculator and a Number Guessing Game.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P02 & P03): Calculator & Guessing Game
- **P02 — Modular Calculator:** \`add\`, \`subtract\`, \`multiply\`, \`divide\` functions உருவாக்கி, division-by-zero error-ஐத் தடுக்கவும்.
- **P03 — Number Guessing Game:** \`Math.floor(Math.random() * 100) + 1\` மூலம் 1–100 ரகசிய எண்ணை உருவாக்கி, \`Too High\` / \`Too Low\` / \`Correct!\` என வழிகாட்டவும்.
- **Input Validation:** பயனர் \`NaN\` அல்லது தவறான input கொடுத்தால் \`Number.isNaN(num)\` மூலம் சரிபார்க்கவும்.`,
    keyTakeaways: [
      'Break mini-projects into small pure functions (calculate, validateInput, checkGuess).',
      'Always guard against division by zero and NaN user inputs.',
      'Math.floor(Math.random() * max) + 1 generates uniform integers from 1 to max.',
      'Track attempt counts and game state cleanly in dedicated variables.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Calculator Engine',
        language: 'javascript',
        code: `function calculate(a, op, b) {\n  if (op === '+') return a + b;\n  if (op === '-') return a - b;\n  if (op === '*') return a * b;\n  if (op === '/') return b === 0 ? 'Cannot divide by 0' : a / b;\n  return 'Unknown operator';\n}\nconsole.log(calculate(12, '*', 4), calculate(10, '/', 0));`,
        expectedOutput: '48 Cannot divide by 0',
        explanation: 'Handles all four arithmetic operations plus division-by-zero safety.',
      },
      {
        title: 'Program 2: Number Guessing Evaluator',
        language: 'javascript',
        code: `function evaluateGuess(secret, guess) {\n  if (Number.isNaN(guess)) return 'Invalid number';\n  if (guess === secret) return 'Correct!';\n  return guess > secret ? 'Too High' : 'Too Low';\n}\nconsole.log(evaluateGuess(42, 30), evaluateGuess(42, 42));`,
        expectedOutput: 'Too Low Correct!',
        explanation: 'Pure guess-checking helper ready to wire into a DOM or prompt loop.',
      },
    ],
    quiz: [
      { q: 'Which expression produces a random integer from 1 to 10?', opts: ['Math.random() * 10', 'Math.floor(Math.random() * 10) + 1', 'Math.round(Math.random() * 9)', 'Math.ceil(Math.random() * 9)'], a: 1 },
      { q: 'How do you safely check if a parsed number is Not-a-Number?', opts: ['x === NaN', 'Number.isNaN(x)', 'typeof x === "NaN"', 'x == null'], a: 1 },
      { q: 'Why guard b === 0 in divide(a, b)?', opts: ['Prevent syntax error', 'Avoid Infinity/invalid math result', 'Speed up loop', 'Convert to string'], a: 1 },
      { q: 'Which operator converts "42" to number 42 cleanly?', opts: ['Number("42")', 'Boolean("42")', 'String(42)', 'Array("42")'], a: 0 },
      { q: 'Why separate game logic from UI prompts?', opts: ['Easier testing and reuse', 'Required by browser', 'Makes HTML smaller', 'Removes CSS'], a: 0 },
    ],
  },
  19: {
    title: 'Understanding the DOM Tree & Selecting Elements',
    language: 'javascript',
    overview: 'Explore how browsers parse HTML into the Document Object Model (DOM) tree and select single or multiple elements reliably with querySelector, querySelectorAll, and getElementById.',
    tamilNotesMarkdown: `### 1. DOM Tree & Element Selection
- **DOM என்றால் என்ன?** Browser HTML-ஐப் படித்து உருவாக்கும் **Object Tree** தான் DOM (Document Object Model). JS மூலம் HTML-ஐ மாற்ற DOM பாலமாக உள்ளது.
- **Modern Selectors:**
  - \`document.querySelector('.card')\` — முதல் பொருந்தும் element-ஐத் தரும்.
  - \`document.querySelectorAll('.card')\` — அனைத்துப் பொருந்தும் elements-ஐயும் **NodeList**-ஆகத் தரும்.
  - \`document.getElementById('hero-title')\` — ID மூலம் வேகமாகத் தேட.
- **Script Placement:** \`<script defer src="app.js"></script>\` பயன்படுத்தினால் HTML முழுவதும் parse ஆன பிறகே JS இயங்கும்.`,
    keyTakeaways: [
      'The DOM is a live tree of element, text, and attribute nodes created from HTML.',
      'querySelector() returns the first matching Element or null; querySelectorAll() returns a NodeList.',
      'Always use <script defer> in <head> (or place <script> before </body>) so DOM nodes exist.',
      'Check for null before reading properties on a selected DOM element.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Selecting & Iterating DOM Cards',
        language: 'javascript',
        code: `const heading = document.querySelector('h1');\nconst cards = document.querySelectorAll('.course-card');\nif (heading) console.log('Heading:', heading.textContent);\nconsole.log('Total cards:', cards.length);`,
        expectedOutput: 'Logs heading text and count of .course-card elements in the page.',
        explanation: 'Uses null-safe querySelector and NodeList length inspection.',
      },
      {
        title: 'Program 2: Traversing Parent & Sibling Nodes',
        language: 'javascript',
        code: `const activeItem = document.querySelector('.nav-item.active');\nif (activeItem) {\n  console.log('Parent:', activeItem.parentElement?.tagName);\n  console.log('Next:', activeItem.nextElementSibling?.textContent);\n}`,
        expectedOutput: 'Logs parent tag name and next sibling item text.',
        explanation: 'Demonstrates element-only traversal properties parentElement and nextElementSibling.',
      },
    ],
    quiz: [
      { q: 'What does document.querySelectorAll(".btn") return?', opts: ['An Array', 'A NodeList', 'A single Element', 'A String'], a: 1 },
      { q: 'What does querySelector() return if no element matches?', opts: ['undefined', 'false', 'null', '[]'], a: 2 },
      { q: 'Which script attribute loads JS in parallel and runs after HTML parsing?', opts: ['async', 'defer', 'module-off', 'lazy'], a: 1 },
      { q: 'Which method selects an element strictly by its id without #?', opts: ['querySelector', 'getElementById', 'getElementsByClassName', 'closest'], a: 1 },
      { q: 'Which property accesses the parent Element of a node?', opts: ['parentNodeName', 'parentElement', 'upElement', 'outerParent'], a: 1 },
    ],
  },
  20: {
    title: 'Modifying DOM Content, Attributes & Styles',
    language: 'javascript',
    overview: 'Update UI safely using textContent vs innerHTML (XSS prevention), manage CSS states via classList.toggle/add/remove, and read/write data-* attributes.',
    tamilNotesMarkdown: `### 1. DOM Content, Attributes & classList
- **\`textContent\` vs \`innerHTML\`:** User input-ஐக் காட்ட எப்போதும் **\`textContent\`** பயன்படுத்தவும் (XSS தாக்குதலைத் தடுக்கும்). HTML tags தேவைப்படும்போது மட்டுமே trusted string-க்கு \`innerHTML\`.
- **\`classList\` API:** Inline \`element.style\`-க்குப் பதிலாக \`el.classList.add('active')\`, \`remove()\`, \`toggle('dark')\` பயன்படுத்துவது சுத்தமான நடைமுறை.
- **Attributes & \`dataset\`:** \`img.setAttribute('alt', 'Logo')\` மற்றும் \`data-id="42"\` மதிப்பை \`el.dataset.id\` மூலம் படிக்கலாம்.`,
    keyTakeaways: [
      'Use textContent for untrusted/user text to prevent Cross-Site Scripting (XSS).',
      'Prefer classList.add/remove/toggle with CSS classes over inline element.style mutations.',
      'Access HTML data-* attributes cleanly via element.dataset.',
      'Use document.createElement() + append() to build new DOM elements programmatically.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Dark Mode Toggle with classList',
        language: 'javascript',
        code: `const btn = document.querySelector('#theme-btn');\nbtn?.addEventListener('click', () => {\n  const isDark = document.body.classList.toggle('dark-theme');\n  btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';\n});`,
        expectedOutput: 'Toggles .dark-theme on body and updates button label safely.',
        explanation: 'Combines classList.toggle return boolean with safe textContent update.',
      },
      {
        title: 'Program 2: Creating a Badge Element Safely',
        language: 'javascript',
        code: `const badge = document.createElement('span');\nbadge.className = 'pill';\nbadge.textContent = 'New Lesson';\nbadge.dataset.day = '20';\ndocument.body.append(badge);`,
        expectedOutput: 'Appends <span class="pill" data-day="20">New Lesson</span> to body.',
        explanation: 'Builds and mounts a DOM node without innerHTML.',
      },
    ],
    quiz: [
      { q: 'Which property is safest for inserting user-typed text into the DOM?', opts: ['innerHTML', 'outerHTML', 'textContent', 'insertAdjacentHTML'], a: 2 },
      { q: 'Which method adds a CSS class if absent and removes it if present?', opts: ['classList.switch()', 'classList.toggle()', 'classList.flip()', 'className.swap()'], a: 1 },
      { q: 'How do you read data-course-id="101" in JS?', opts: ['el.data.courseId', 'el.dataset.courseId', 'el.attributes.courseId', 'el.getData("courseId")'], a: 1 },
      { q: 'Which method creates a new detached HTML element in memory?', opts: ['document.newElement()', 'document.createElement()', 'document.buildNode()', 'new Element()'], a: 1 },
      { q: 'Why avoid excessive inline element.style assignments?', opts: ['Harder to maintain than CSS classes', 'Throws syntax error', 'Disables JavaScript', 'Blocks network'], a: 0 },
    ],
  },
  21: {
    title: 'Event Listeners, Event Object & Form Handling',
    language: 'javascript',
    overview: 'Respond to user clicks, keyboard input, and form submissions with addEventListener, inspect event.target and event.key, and call event.preventDefault() on forms.',
    tamilNotesMarkdown: `### 1. Event Listeners & Form Handling
- **\`addEventListener('click', handler)\`:** HTML-இல் \`onclick=""\` எழுதாமல் JS-இல் \`addEventListener\` பயன்படுத்துங்கள்.
- **Event Object (\`e\`):** \`e.target\` (எந்த element click ஆனது), \`e.key\` (எந்த key அழுத்தப்பட்டது), \`e.currentTarget\`.
- **Form Submit & \`e.preventDefault()\`:** \`<form>\` submit ஆகும்போது page refresh ஆகாமல் தடுக்க **\`e.preventDefault()\`** அவசியம்.
- **Live Input Validation:** \`input\` event மூலம் user type செய்யும்போதே feedback காட்டலாம்.`,
    keyTakeaways: [
      'Always use addEventListener() instead of inline HTML onclick attributes.',
      'Call event.preventDefault() inside form submit handlers to stop full-page reloads.',
      'Use FormData(form) or input.value.trim() to read and validate form fields.',
      'event.target identifies the element that triggered the event; event.key identifies pressed keys.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Prevent-Default Form Submit Handler',
        language: 'javascript',
        code: `const form = document.querySelector('#signup-form');\nform?.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const email = form.elements.email.value.trim();\n  if (!email.includes('@')) return console.log('Invalid email');\n  console.log('Submitted:', email);\n});`,
        expectedOutput: 'Validates email without reloading the page.',
        explanation: 'Uses preventDefault() and form.elements for clean form handling.',
      },
      {
        title: 'Program 2: Keyboard Shortcut Listener',
        language: 'javascript',
        code: `document.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') {\n    console.log('Close active modal');\n  }\n});`,
        expectedOutput: 'Logs modal close action whenever Escape key is pressed.',
        explanation: 'Inspects event.key for accessible keyboard interactions.',
      },
    ],
    quiz: [
      { q: 'What does e.preventDefault() do in a form submit listener?', opts: ['Clears all inputs', 'Stops the browser from reloading/submitting', 'Deletes the form', 'Stops event bubbling'], a: 1 },
      { q: 'Which event fires immediately as a user types into an <input>?', opts: ['submit', 'input', 'load', 'blur'], a: 1 },
      { q: 'Which property tells you which keyboard key was pressed?', opts: ['e.codeKey', 'e.key', 'e.button', 'e.target'], a: 1 },
      { q: 'Why prefer addEventListener over el.onclick = ...?', opts: ['Allows multiple listeners without overwriting', 'Works only in Chrome', 'Shorter syntax', 'Runs faster'], a: 0 },
      { q: 'What does .trim() do on form input values?', opts: ['Converts to lowercase', 'Removes leading and trailing whitespace', 'Validates email', 'Encrypts text'], a: 1 },
    ],
  },
  22: {
    title: 'Event Bubbling, Delegation & Dynamic UI Lists',
    language: 'javascript',
    overview: 'Understand event propagation (capturing, target, bubbling), stopPropagation(), and implement Event Delegation with closest() to handle dynamically added list items efficiently.',
    tamilNotesMarkdown: `### 1. Event Bubbling & Event Delegation
- **Event Bubbling:** ஒரு child button-ஐ click செய்தால், அந்த event அதன் parent -> grandparent -> \`document\` வரை மேலே செல்லும் (bubbles up).
- **Event Delegation:** 100 list items-க்குத் தனித்தனியாக 100 listeners போடுவதற்குப் பதிலாக, அதன் **parent \`<ul>\`-க்கு ஒரே ஒரு listener** போட்டு \`e.target.closest('button')\` மூலம் எது click ஆனது எனக் கண்டறியலாம்!
- **நன்மை:** புதிதாக JS மூலம் சேர்க்கப்படும் dynamic items-க்கும் தானாகவே click வேலை செய்யும்.`,
    keyTakeaways: [
      'Events bubble upward from the target element through ancestors unless stopPropagation() is called.',
      'Event delegation attaches one listener to a stable parent container instead of many child nodes.',
      'Use e.target.closest(selector) so clicks on nested icons inside buttons still match reliably.',
      'Delegation automatically works for dynamically created DOM elements.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Delegated Delete & Toggle on Todo List',
        language: 'javascript',
        code: `const list = document.querySelector('#todo-list');\nlist?.addEventListener('click', (e) => {\n  const delBtn = e.target.closest('[data-action="delete"]');\n  if (!delBtn) return;\n  delBtn.closest('li')?.remove();\n});`,
        expectedOutput: 'Removes the clicked todo <li> even for newly added items.',
        explanation: 'Single parent listener handles all current and future delete buttons.',
      },
      {
        title: 'Program 2: Stopping Modal Backdrop Bubbling',
        language: 'javascript',
        code: `modalBox?.addEventListener('click', (e) => {\n  e.stopPropagation();\n});\nbackdrop?.addEventListener('click', () => closeModal());`,
        expectedOutput: 'Clicking inside modalBox keeps it open; clicking backdrop closes it.',
        explanation: 'Demonstrates stopPropagation() to prevent clicks inside a dialog from closing it.',
      },
    ],
    quiz: [
      { q: 'In which phase do standard addEventListener handlers run by default?', opts: ['Capturing', 'Bubbling', 'Pre-render', 'Idle'], a: 1 },
      { q: 'Why is event.target.closest(".del-btn") better than checking classList directly?', opts: ['Matches clicks on child icons inside the button', 'Removes CSS', 'Reloads page', 'Prevents bubbling'], a: 0 },
      { q: 'What is the main benefit of Event Delegation?', opts: ['Fewer listeners and automatic support for dynamic elements', 'Disables forms', 'Encrypts DOM', 'Avoids HTML'], a: 0 },
      { q: 'Which method stops an event from bubbling to parent elements?', opts: ['e.preventDefault()', 'e.stopPropagation()', 'e.cancel()', 'e.halt()'], a: 1 },
      { q: 'Where should a delegated click listener be attached?', opts: ['window only', 'Each child button', 'A stable parent container', 'document.head'], a: 2 },
    ],
  },
  23: {
    title: 'JSON & Browser Storage (localStorage / sessionStorage)',
    language: 'javascript',
    overview: 'Serialize and parse objects with JSON.stringify() and JSON.parse(), persist user preferences and app state in localStorage vs sessionStorage, and handle malformed JSON safely.',
    tamilNotesMarkdown: `### 1. JSON & Browser Storage
- **JSON (\`stringify\` & \`parse\`):** \`localStorage\` string மட்டுமே சேமிக்கும்! எனவே Array/Object-ஐச் சேமிக்க \`JSON.stringify(data)\` மற்றும் திரும்பப் பெற \`JSON.parse(raw)\` அவசியம்.
- **\`localStorage\` vs \`sessionStorage\`:**
  - \`localStorage\`: Browser மூடினாலும் data அழியாது (Theme, Todo list).
  - \`sessionStorage\`: Tab மூடியதும் data அழிந்துவிடும் (Temporary form draft).
- **Safe Parse:** Corrupted JSON வந்தால் crash ஆகாமல் \`try { JSON.parse(raw) } catch { return []; }\` எழுதவும்.`,
    keyTakeaways: [
      'Web Storage (localStorage/sessionStorage) stores only string key-value pairs (~5MB limit).',
      'Use JSON.stringify() before saving objects/arrays and JSON.parse() when reading them back.',
      'Always wrap JSON.parse() in try/catch to guard against corrupted storage data.',
      'Never store sensitive secrets or unencrypted passwords in localStorage.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Save & Load Helper for localStorage',
        language: 'javascript',
        code: `function loadState(key, fallback = []) {\n  try {\n    const raw = localStorage.getItem(key);\n    return raw ? JSON.parse(raw) : fallback;\n  } catch {\n    return fallback;\n  }\n}\nfunction saveState(key, value) {\n  localStorage.setItem(key, JSON.stringify(value));\n}`,
        expectedOutput: 'Safely persists and restores JSON arrays/objects without crashing on invalid JSON.',
        explanation: 'Production-safe wrapper around localStorage + JSON.',
      },
      {
        title: 'Program 2: Persisting Theme Preference',
        language: 'javascript',
        code: `localStorage.setItem('msr_theme', 'dark');\nconst savedTheme = localStorage.getItem('msr_theme') || 'light';\nconsole.log('Active theme:', savedTheme);`,
        expectedOutput: 'Active theme: dark',
        explanation: 'Stores and reads a simple string preference.',
      },
    ],
    quiz: [
      { q: 'What data type does localStorage.getItem() return?', opts: ['Object', 'String or null', 'Array', 'Number'], a: 1 },
      { q: 'Which method converts a JS array into a JSON string?', opts: ['JSON.parse()', 'JSON.stringify()', 'JSON.encode()', 'Object.toJSON()'], a: 1 },
      { q: 'Which storage clears automatically when the browser tab closes?', opts: ['localStorage', 'sessionStorage', 'IndexedDB', 'CacheStorage'], a: 1 },
      { q: 'Why wrap JSON.parse() in try/catch?', opts: ['Invalid JSON throws SyntaxError', 'It is async', 'Browser blocks it', 'It mutates arrays'], a: 0 },
      { q: 'Which method removes a single key from localStorage?', opts: ['deleteItem()', 'removeItem()', 'popItem()', 'clearKey()'], a: 1 },
    ],
  },
  24: {
    title: 'Month 1 Capstone Lab: Todo App + Month 1 Exam Prep',
    language: 'javascript',
    overview: 'Combine Semantic HTML5, Tailwind/CSS3, DOM Manipulation, Event Delegation, and localStorage persistence to ship P04 (Interactive Todo App) and review Month 1 core concepts.',
    tamilNotesMarkdown: `### 1. Month 1 Capstone Lab (P04): Persistent Todo App
- **State-Driven UI:** Todos-ஐ ஒரு Array of Objects (\`{ id, text, completed }\`) ஆக வைத்து, மாற்றங்கள் நடக்கும்போதெல்லாம் \`saveState()\` + \`renderTodos()\` அழைக்கவும்.
- **Filter Tabs:** \`All\`, \`Active\`, \`Completed\` filters + live remaining counter.
- **Month 1 Recap:** Semantic HTML5 -> CSS Box Model/Flex/Grid -> JS Logic -> DOM Delegation -> \`localStorage\`.`,
    keyTakeaways: [
      'Keep a single source of truth (todos array) and re-render UI from state.',
      'Persist every add, toggle, and delete mutation to localStorage immediately.',
      'Use Event Delegation on the todo container for toggle and delete actions.',
      'Escape or render user text with textContent to keep the Todo App XSS-safe.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Todo State Reducer Functions',
        language: 'javascript',
        code: `let todos = [];\nconst addTodo = (text) => todos.push({ id: Date.now(), text: text.trim(), done: false });\nconst toggleTodo = (id) => { todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t); };\naddTodo('Complete Month 1');\ntoggleTodo(todos[0].id);\nconsole.log(todos);`,
        expectedOutput: '[{ id: ..., text: "Complete Month 1", done: true }]',
        explanation: 'Clean state functions ready to pair with render() and localStorage.',
      },
      {
        title: 'Program 2: Filtering Active vs Completed Tasks',
        language: 'javascript',
        code: `const items = [{ text: 'HTML', done: true }, { text: 'Todo Lab', done: false }];\nconst remaining = items.filter(t => !t.done).length;\nconsole.log(\`\${remaining} task(s) left\`);`,
        expectedOutput: '1 task(s) left',
        explanation: 'Derives remaining task count directly from state.',
      },
    ],
    quiz: [
      { q: 'In a state-driven Todo App, what is the single source of truth?', opts: ['DOM innerHTML', 'The todos state array', 'CSS classes', 'window.location'], a: 1 },
      { q: 'When should todos be saved to localStorage?', opts: ['Only on page close', 'After every add/toggle/delete update', 'Every 10 minutes', 'Never'], a: 1 },
      { q: 'Which array method filters out a deleted todo by id?', opts: ['push()', 'filter()', 'join()', 'sort()'], a: 1 },
      { q: 'Which property prevents XSS when rendering todo text?', opts: ['innerHTML', 'textContent', 'eval', 'document.write'], a: 1 },
      { q: 'Which CSS layout system best aligns the todo input and Add button in a row?', opts: ['float', 'Flexbox', 'table', 'position: fixed'], a: 1 },
    ],
  },
};
