/**
 * Week 1 Quizzes, Exercises, Homeworks & P00 Portfolio Milestone
 * Synced for the Full Stack Web Development (MERN) course.
 */

export const WEEK1_QUIZZES = [
  {
    title: 'Day 1 Quiz: How the Web Works, VS Code & DevTools',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'What is the main job of DNS (Domain Name System)?',
        options: [
          'Encrypt passwords before sending them over Wi-Fi',
          'Translate human-readable domain names into IP addresses',
          'Style HTML headings with colors and fonts',
          'Store browser bookmarks locally',
        ],
        correctIndex: 1,
        explanation: 'DNS acts as the internet phonebook, converting domain names like google.com into numerical IP addresses.',
      },
      {
        question: 'Chrome DevTools Network tab shows status 404 for /about.html. What does this mean?',
        options: [
          'Your internet connection is offline',
          'The server crashed internally',
          'The server is reachable, but about.html does not exist at that path',
          'The page loaded successfully',
        ],
        correctIndex: 2,
        explanation: '404 Not Found means the server responded, but the requested resource path does not exist.',
      },
      {
        question: 'True or False: Editing an <h1> in Chrome DevTools Elements tab changes the website for everyone on the internet.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'DevTools edits only mutate your local browser DOM in memory and reset on refresh.',
      },
      {
        question: 'Why does <h1>Welcome!</h1> inside <head> fail to appear on the webpage?',
        options: [
          '<head> is only for invisible metadata; visible content belongs in <body>',
          '<h1> is deprecated in HTML5',
          'Browsers only render <h2> inside <head>',
          'You must use <title> instead of <h1>',
        ],
        correctIndex: 0,
        explanation: 'Metadata lives in <head>; all visible elements belong inside <body>.',
      },
      {
        question: 'Why do we use VS Code Live Server (http://127.0.0.1:5500) instead of file:///...?',
        options: [
          'It compiles TypeScript automatically',
          'It simulates a real HTTP server for status codes, auto-reload, and future API calls',
          'HTML5 does not open without Live Server',
          'It uploads files to GitHub automatically',
        ],
        correctIndex: 1,
        explanation: 'Live Server serves pages over HTTP, avoiding file:// restrictions and enabling Network tab inspection.',
      },
    ],
  },
  {
    title: 'Day 2 Quiz: HTML5 Text, Links, Images & File Paths',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'Which HTML tag conveys genuine semantic importance (not just visual bold)?',
        options: ['<b>', '<strong>', '<big>', '<em>'],
        correctIndex: 1,
        explanation: '<strong> indicates strong importance for screen readers and SEO.',
      },
      {
        question: 'Inside pages/contact.html, which src loads logo.svg from the root assets/ folder?',
        options: ['assets/logo.svg', '../assets/logo.svg', '/pages/assets/logo.svg', 'assets\\logo.svg'],
        correctIndex: 1,
        explanation: '../ steps up one directory from pages/ to root, then enters assets/.',
      },
      {
        question: 'Adding rel="noopener noreferrer" with target="_blank" improves:',
        options: ['Page font size', 'Security and privacy against window.opener access', 'Image resolution', 'CSS Grid alignment'],
        correctIndex: 1,
        explanation: 'rel="noopener noreferrer" prevents external tabs from accessing window.opener.',
      },
      {
        question: 'What is wrong with <img src="C:\\Users\\Aarav\\pic.jpg">?',
        options: [
          'Uses a local machine drive path with backslashes and lacks an alt attribute',
          '<img> requires a closing </img> tag',
          'JPG images are unsupported in HTML5',
          'src must be named href',
        ],
        correctIndex: 0,
        explanation: 'Always use relative forward-slash web paths and include descriptive alt text.',
      },
      {
        question: 'Why is the alt attribute mandatory on meaningful <img> elements?',
        options: [
          'It speeds up DNS lookup',
          'It supports screen readers, SEO, and fallback text when an image fails to load',
          'It converts PNG to SVG',
          'It encrypts the image over HTTPS',
        ],
        correctIndex: 1,
        explanation: 'alt text makes images accessible, searchable, and resilient to 404 errors.',
      },
    ],
  },
  {
    title: 'Day 3 Quiz: Lists, Tables & Semantic HTML5 Structure',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'Which HTML element wraps the dominant, unique content of a page (once per page)?',
        options: ['<section>', '<main>', '<div>', '<article>'],
        correctIndex: 1,
        explanation: 'Only one <main> landmark should exist per page.',
      },
      {
        question: 'True or False: Using <table> to build a 2-column website layout is a modern best practice.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'Tables are strictly for 2D tabular data; CSS Flexbox and Grid handle layouts.',
      },
      {
        question: 'What is invalid about <ul><h3>Skills</h3><li>HTML</li></ul>?',
        options: [
          '<h3> is not allowed in HTML5',
          'Only <li> elements may be direct children of <ul>',
          '<ul> cannot contain text',
          '<li> must come before <ul>',
        ],
        correctIndex: 1,
        explanation: 'Place headings above <ul>, never as bare direct children inside <ul>.',
      },
      {
        question: 'Which attribute on <th> tells screen readers that a header applies to a column?',
        options: ['type="col"', 'scope="col"', 'for="col"', 'col="true"'],
        correctIndex: 1,
        explanation: 'scope="col" associates column headers with cells below them.',
      },
      {
        question: 'Why prefer <header>, <nav>, <main>, <footer> over <div> everywhere?',
        options: [
          'Screen readers and search engines understand page landmarks immediately',
          '<div> tags are removed from HTML5',
          'Semantic tags automatically add Tailwind colors',
          '<div> causes 404 errors',
        ],
        correctIndex: 0,
        explanation: 'Semantic landmarks improve accessibility, SEO, and code readability.',
      },
    ],
  },
  {
    title: 'Day 4 Quiz: HTML5 Forms, Inputs, Labels & Native Validation',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'Why must radio buttons in a group share the exact same name attribute?',
        options: [
          'For CSS styling',
          'So only one option in the group can be selected at a time',
          'To make them checkboxes',
          'To hide them from DevTools',
        ],
        correctIndex: 1,
        explanation: 'A shared name groups radio buttons into a mutually exclusive choice.',
      },
      {
        question: 'Why does <input id="city" type="text" required /> fail to send its value on submit?',
        options: [
          'Missing the name attribute',
          'type="text" is invalid',
          'required blocks submission',
          'id must be uppercase',
        ],
        correctIndex: 0,
        explanation: 'Browsers only include inputs that have a name attribute in form payloads.',
      },
      {
        question: 'True or False: method="get" is safe for login forms because type="password" hides dots.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'GET appends form values in plain text inside the URL; always use POST for sensitive data.',
      },
      {
        question: 'Which attribute pairs <label> with <input id="phone">?',
        options: ['name="phone"', 'for="phone"', 'target="phone"', 'ref="phone"'],
        correctIndex: 1,
        explanation: '<label for="phone"> links to <input id="phone">.',
      },
      {
        question: 'Why do we still need server-side validation if HTML required already checks inputs?',
        options: [
          'Anyone can remove required in DevTools or bypass the browser with Postman',
          'HTML required only works on Firefox',
          'Servers cannot read HTML forms',
          'required slows down DNS',
        ],
        correctIndex: 0,
        explanation: 'Client validation is for UX; backend validation is required for security.',
      },
    ],
  },
  {
    title: 'Day 5 Quiz: Multimedia, SEO Meta Tags & Accessibility',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'Which <meta> tag provides the summary snippet shown in Google Search results?',
        options: [
          '<meta charset="UTF-8">',
          '<meta name="description" content="...">',
          '<meta name="viewport">',
          '<title>',
        ],
        correctIndex: 1,
        explanation: 'Search engines display <meta name="description"> under the page title.',
      },
      {
        question: 'Why is <a href="mern.pdf">Click here</a> poor for accessibility?',
        options: [
          'PDF links are invalid in HTML5',
          'Screen readers list links out of context, so "Click here" gives zero destination info',
          'href cannot end in .pdf',
          '<a> tags require alt attributes',
        ],
        correctIndex: 1,
        explanation: 'Use descriptive link text like "Download MERN Syllabus PDF".',
      },
      {
        question: 'True or False: <figcaption> is used inside <figure> to give an image a semantic caption.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation: '<figure> + <figcaption> semantically pairs media with its caption.',
      },
      {
        question: 'Which attribute should every <iframe> include for screen readers?',
        options: ['alt', 'title', 'name', 'for'],
        correctIndex: 1,
        explanation: '<iframe> uses title="..." so assistive tech announces what is embedded.',
      },
      {
        question: 'What do Open Graph (og:title, og:description) tags power?',
        options: [
          'Rich link preview cards on WhatsApp, LinkedIn, and social platforms',
          'Database indexing in MongoDB',
          'Live Server auto-reload',
          'Git commit messages',
        ],
        correctIndex: 0,
        explanation: 'Social platforms read og: meta tags to render link previews.',
      },
    ],
  },
  {
    title: 'Day 6 Quiz: Git & GitHub Fundamentals',
    durationMinutes: 10,
    passingScorePercent: 60,
    questions: [
      {
        question: 'Which command shows modified, staged, and untracked files?',
        options: ['git log', 'git status', 'git push', 'git init'],
        correctIndex: 1,
        explanation: 'git status inspects the current working tree and staging area.',
      },
      {
        question: 'True or False: Git and GitHub are the exact same tool.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'Git is local version control; GitHub is cloud hosting for Git repositories.',
      },
      {
        question: 'You edit index.html and run git commit -m "update", and Git says "nothing added to commit". Why?',
        options: [
          'You skipped git add . to stage changes first',
          'Git cannot track .html files',
          'You need git push before git commit',
          'Commit messages cannot be one word',
        ],
        correctIndex: 0,
        explanation: 'Always stage changes with git add before running git commit.',
      },
      {
        question: 'Why do we add .env and node_modules/ to .gitignore?',
        options: [
          'To delete them from your laptop',
          'To keep secrets and huge reproducible folders out of Git history',
          'To make HTML load faster',
          'Git requires .gitignore before git init',
        ],
        correctIndex: 1,
        explanation: '.gitignore prevents committing private secrets and heavy generated dependencies.',
      },
      {
        question: 'What is the difference between git commit and git push?',
        options: [
          'git commit saves locally; git push uploads local commits to a remote like GitHub',
          'git push saves locally; git commit uploads to GitHub',
          'They are identical aliases',
          'git commit deletes old branches',
        ],
        correctIndex: 0,
        explanation: 'Commits are local checkpoints; push syncs them to your remote repository.',
      },
    ],
  },
  {
    title: 'Week 1 Sunday Assessment (15 Questions — Days 1–6)',
    durationMinutes: 45,
    passingScorePercent: 70,
    questions: [
      {
        question: 'Which system translates react.dev into a numerical IP address before HTTP requests?',
        options: ['HTML5 Parser', 'DNS (Domain Name System)', 'Live Server', 'Git Remote'],
        correctIndex: 1,
        explanation: 'DNS resolves domain names into IP addresses.',
      },
      {
        question: 'Inside pages/contact.html, which src loads logo.svg from root assets/?',
        options: ['assets/logo.svg', '../assets/logo.svg', '/pages/assets/logo.svg', 'assets\\logo.svg'],
        correctIndex: 1,
        explanation: '../ moves up one folder from pages/ to root.',
      },
      {
        question: 'Which HTML5 landmark should appear at most once per page for primary unique content?',
        options: ['<section>', '<article>', '<main>', '<header>'],
        correctIndex: 2,
        explanation: '<main> wraps the unique primary content of the document.',
      },
      {
        question: 'Which attribute on <input> is mandatory for browsers to include the value on submit?',
        options: ['placeholder', 'class', 'name', 'title'],
        correctIndex: 2,
        explanation: 'Fields without a name attribute are omitted from form submission.',
      },
      {
        question: 'Which Git command records a permanent local snapshot of staged changes?',
        options: ['git init', 'git status', 'git add .', 'git commit -m "message"'],
        correctIndex: 3,
        explanation: 'git commit creates a snapshot from the staging area.',
      },
      {
        question: 'After editing <h1> in DevTools Elements and pressing Ctrl+R, what appears and what status logs?',
        options: [
          'Original server text returns with 200 OK (or 304)',
          'DevTools edit persists forever',
          'Browser shows 500 Internal Server Error',
          'File is deleted from disk',
        ],
        correctIndex: 0,
        explanation: 'DevTools Elements edits are temporary in browser memory only.',
      },
      {
        question: 'Submitting a form with required email blank and password minlength="6" set to "123":',
        options: [
          'Submits anyway',
          'Is blocked by native browser validation until valid',
          'Converts GET to POST',
          'Deletes the password field',
        ],
        correctIndex: 1,
        explanation: 'Native HTML5 validation blocks invalid submissions in the browser.',
      },
      {
        question: 'Three radio buttons with name="tier1", name="tier2", name="tier3" will:',
        options: [
          'Act mutually exclusive',
          'Allow all three to stay selected simultaneously',
          'Fail to render',
          'Submit as a single boolean',
        ],
        correctIndex: 1,
        explanation: 'Radio buttons must share the exact same name to be mutually exclusive.',
      },
      {
        question: 'In <ul><h3>Skills</h3><li>HTML5</li></ul>, what is the structural bug?',
        options: [
          '<h3> cannot be a direct child of <ul>; only <li> is allowed',
          '<li> cannot contain text',
          '<ul> requires type="bullets"',
          '<h3> must be inside <li> before <ul>',
        ],
        correctIndex: 0,
        explanation: 'Place headings outside <ul>; only <li> may be direct children.',
      },
      {
        question: 'If git commit prints "nothing added to commit", what command fixes it first?',
        options: ['git push', 'git add .', 'git log', 'git remote -v'],
        correctIndex: 1,
        explanation: 'Stage changes with git add . before committing.',
      },
      {
        question: 'Why use Live Server + HTTPS instead of file:/// and plain HTTP?',
        options: [
          'Live Server tests real HTTP requests; HTTPS encrypts sensitive traffic in transit',
          'file:/// deletes CSS files',
          'HTTP cannot load HTML5',
          'Live Server pushes code to GitHub',
        ],
        correctIndex: 0,
        explanation: 'HTTP simulation and TLS encryption are essential web foundations.',
      },
      {
        question: 'Why is HTML native validation (required) UX rather than security?',
        options: [
          'Users can remove attributes in DevTools or send raw Postman requests to the server',
          'HTML required only checks spaces',
          'Browsers ignore required on POST forms',
          'Security only applies to CSS',
        ],
        correctIndex: 0,
        explanation: 'Server-side validation is mandatory because client checks can be bypassed.',
      },
      {
        question: 'Which <head> tags fix blank WhatsApp/LinkedIn link preview cards?',
        options: [
          '<meta name="viewport"> only',
          'Open Graph tags (og:title, og:description) + <meta name="description">',
          '<script> tags',
          '<figcaption>',
        ],
        correctIndex: 1,
        explanation: 'Social platforms read Open Graph metadata from <head>.',
      },
      {
        question: 'How do you fix an unlabeled <iframe> and "Click here" links for screen readers?',
        options: [
          'Add title="..." to <iframe> and use descriptive link text',
          'Add alt="..." to <iframe> and bold "Click here"',
          'Wrap both in <div>',
          'Remove <iframe> from <body>',
        ],
        correctIndex: 0,
        explanation: 'iframes use title; links must describe their destination.',
      },
      {
        question: 'Which HTML5 landmark pairs with <ul><li><a> to build an accessible navigation bar?',
        options: ['<nav aria-label="Primary">', '<aside>', '<footer>', '<figure>'],
        correctIndex: 0,
        explanation: 'Semantic navigation wraps <ul> links inside <nav aria-label="...">.',
      },
    ],
  },
];

export const WEEK1_PROBLEMS = [
  {
    title: 'D001 Easy: First Valid HTML5 Page (welcome.html)',
    type: 'short_answer',
    difficulty: 'easy',
    tags: ['HTML5', 'Boilerplate', 'Day 1'],
    description:
      'Write a valid HTML5 document (welcome.html) containing <!DOCTYPE html>, <html lang="en">, <head> with <title>My Coding Journey - Day 1</title>, and <body> with one <h1> and two <p> paragraphs.',
    hints: ['Include <!DOCTYPE html>, <head>, <title>, <body>, <h1>, and <p>.'],
    expectedKeywords: ['<!DOCTYPE html>', '<html', '<head>', '<title>', '<body>', '<h1>', '<p>'],
    solutionExplanation:
      'Start with <!DOCTYPE html>, place <title> inside <head>, and keep visible <h1> and <p> elements inside <body>.',
    xpReward: 40,
  },
  {
    title: 'D002 Medium: Multi-Folder Relative Path Navigation',
    type: 'short_answer',
    difficulty: 'medium',
    tags: ['Links', 'Relative Paths', 'Day 2'],
    description:
      'Write the exact HTML <a> and <img> tags needed inside pages/about.html to link back to root index.html and display root assets/avatar.svg with accessible alt text.',
    hints: ['Use ../ to step up one folder from pages/ to root.'],
    expectedKeywords: ['../index.html', '../assets/avatar.svg', 'alt='],
    solutionExplanation:
      'From pages/about.html, ../ moves up to the root folder: href="../index.html" and src="../assets/avatar.svg".',
    xpReward: 60,
  },
  {
    title: 'D003 Medium: Semantic Schedule Table',
    type: 'short_answer',
    difficulty: 'medium',
    tags: ['Tables', 'Semantics', 'Day 3'],
    description:
      'Write an accessible HTML5 <table> inside <main> using <thead>, <tbody>, <tr>, <th scope="col">, and <td> to display a 2-column Week 1 study schedule.',
    hints: ['Never use <table> for layout; include scope="col" on <th>.'],
    expectedKeywords: ['<main>', '<table>', '<thead>', '<tbody>', 'scope="col"', '<td>'],
    solutionExplanation:
      'Group header cells inside <thead> with <th scope="col"> and data rows inside <tbody>.',
    xpReward: 60,
  },
  {
    title: 'D004 Hard: Accessible Registration Form with Native Validation',
    type: 'short_answer',
    difficulty: 'hard',
    tags: ['Forms', 'Validation', 'Accessibility', 'Day 4'],
    description:
      'Write an accessible <form method="post"> with explicit <label for="..."> pairings, name attributes, type="email", required, minlength="6", and mutually exclusive radio buttons.',
    hints: ['Use method="post", matching for/id pairs, name attributes, and identical name on radio buttons.'],
    expectedKeywords: ['method="post"', 'for=', 'name=', 'type="email"', 'required', 'type="radio"'],
    solutionExplanation:
      'Pair every control with <label for="id">, include name attributes for submission, and share one name across radio buttons.',
    xpReward: 80,
  },
  {
    title: 'D005 Medium: SEO & Open Graph Head Configuration',
    type: 'short_answer',
    difficulty: 'medium',
    tags: ['SEO', 'Open Graph', 'Accessibility', 'Day 5'],
    description:
      'Write the <head> meta tags for Google Search description and WhatsApp/LinkedIn Open Graph previews (og:title, og:description), plus a captioned <figure> with <figcaption>.',
    hints: ['Include <meta name="description">, og:title, og:description, <figure>, and <figcaption>.'],
    expectedKeywords: ['name="description"', 'og:title', 'og:description', '<figure>', '<figcaption>'],
    solutionExplanation:
      'Search snippets use <meta name="description">; social previews use property="og:title" and property="og:description".',
    xpReward: 60,
  },
  {
    title: 'D006 Easy: Git First Commit & .gitignore Workflow',
    type: 'short_answer',
    difficulty: 'easy',
    tags: ['Git', 'GitHub', 'CLI', 'Day 6'],
    description:
      'Write the exact terminal commands to initialize a Git repo in your portfolio folder, check status, stage all files, commit with a message, and push to origin main.',
    hints: ['Include git init, git status, git add ., git commit -m, and git push.'],
    expectedKeywords: ['git init', 'git status', 'git add', 'git commit', 'git push'],
    solutionExplanation:
      'Run git init -> git status -> git add . -> git commit -m "feat: ..." -> git push -u origin main.',
    xpReward: 50,
  },
];

export const WEEK1_ASSIGNMENTS = [
  {
    title: 'Week 1 Assignment: DevConnect 2026 Conference Site',
    description:
      'Build a 3-page accessible semantic HTML5 conference website (index.html, pages/speakers.html, pages/register.html) with schedule table, speaker <article> cards, accessible <form method="post">, SEO/OG tags, zero 404s, Lighthouse >= 90, and 4+ Git commits pushed to GitHub.',
    guidance:
      'Step 1: Sketch the 3-page folder tree (index.html, pages/speakers.html, pages/register.html, assets/). Step 2: Build semantic landmarks (<header>, <nav>, <main>, <footer>) first. Step 3: Add the POST registration form with paired <label for="..."> and name attributes. Step 4: Verify zero 404s in DevTools Network tab and push 4+ commits to GitHub.',
    hints: [
      'Remember to use ../index.html when linking back from inside pages/speakers.html or pages/register.html.',
      'All 3 ticket tier radio buttons must share the exact same name="ticketTier" attribute.',
      'Add <meta name="description"> and og:title/og:description inside <head> on every page.',
    ],
    solutionMarkdown: `### Reference Architecture\n\`\`\`text\ndevconnect-2026/\n├── .gitignore\n├── README.md\n├── index.html          (<header>, <nav>, <figure>, schedule <table>, <footer>)\n├── assets/banner.svg\n└── pages/\n    ├── speakers.html   (3 <article> cards + <ul> topics + ../index.html nav)\n    └── register.html   (<form method="post"> + <fieldset> + <label for> + required)\n\`\`\`\n\n### Key Verification Command\n\`git log --oneline\` should show at least 4 descriptive commits pushed via \`git push -u origin main\`.`,
    daysFromNow: 7,
    maxMarks: 100,
    milestoneStage: 'homework',
    isFinalProject: false,
    rubric: [
      { criterion: 'Multi-Page Semantic HTML5 Structure', maxPoints: 25 },
      { criterion: 'Relative Paths & Zero 404s', maxPoints: 20 },
      { criterion: 'Accessible Form & Native Validation', maxPoints: 25 },
      { criterion: 'SEO Meta Tags & Lighthouse >= 90', maxPoints: 15 },
      { criterion: 'Git Workflow & GitHub Push', maxPoints: 15 },
    ],
    xpReward: 150,
  },
  {
    title: 'P00 Milestone: Personal Semantic HTML5 Developer Portfolio (GitHub Pages)',
    description:
      'Build and deploy your personalized 3-page Semantic HTML5 Developer Portfolio (index.html, pages/projects.html, pages/contact.html, assets/avatar.svg) with .gitignore, README.md, 4+ clean Git commits, and a live GitHub Pages URL.',
    guidance:
      'Phase 1: Initialize Git in your portfolio root (verify with pwd). Phase 2: Build index.html with Bio <figure>, Skills <ul>, and 6-Month Roadmap <table>. Phase 3: Build pages/projects.html (<article> cards) and pages/contact.html (<form method="post">). Phase 4: Test with Live Server + Lighthouse >= 90, then deploy via GitHub Settings -> Pages -> main / (root).',
    hints: [
      'Never use C:\\Users\\... paths; use ./assets/avatar.svg at root and ../assets/avatar.svg inside pages/.',
      'Always pair target="_blank" with rel="noopener noreferrer" on external GitHub links.',
      'Wait ~60 seconds after enabling GitHub Pages before testing your live URL.',
    ],
    solutionMarkdown: `### Deployment & Verification Checklist\n1. \`git init && git add . && git commit -m "feat: semantic HTML5 portfolio"\`\n2. \`git remote add origin https://github.com/USERNAME/mern-week1-portfolio.git\`\n3. \`git push -u origin main\`\n4. Enable GitHub Pages -> Deploy from branch \`main\` / \`(root)\`.\n5. Confirm \`200 OK\` on all 3 pages in Chrome DevTools Network tab.`,
    daysFromNow: 10,
    maxMarks: 100,
    milestoneStage: 'milestone',
    isFinalProject: false,
    rubric: [
      { criterion: 'Functionality & Relative Links', maxPoints: 20 },
      { criterion: 'Semantic HTML5 & Accessibility', maxPoints: 25 },
      { criterion: 'Form Validation & SEO Metadata', maxPoints: 20 },
      { criterion: 'Testing & Lighthouse >= 90', maxPoints: 15 },
      { criterion: 'Documentation & GitHub Pages Deployment', maxPoints: 20 },
    ],
    xpReward: 200,
  },
];
