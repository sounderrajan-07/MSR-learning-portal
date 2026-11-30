/**
 * Provides deeply detailed separate Tamil notes, Key Takeaways, Practice Programs,
 * and /api/v1/curriculum PPT/Slides paths for all 144 MERN Stack lessons.
 */

import { MONTH1_WEEK34_DAYS } from './data/month1Week34.js';
import { MONTH2_DAYS } from './data/month2.js';
import { MONTH3_DAYS } from './data/month3.js';
import { MONTH4_DAYS } from './data/month4.js';
import { MONTH5_DAYS } from './data/month5.js';
import { MONTH6_DAYS } from './data/month6.js';

const AUTHORED_DAYS = {
  ...MONTH1_WEEK34_DAYS,
  ...MONTH2_DAYS,
  ...MONTH3_DAYS,
  ...MONTH4_DAYS,
  ...MONTH5_DAYS,
  ...MONTH6_DAYS,
};

const RICH_DAYS = {
  1: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-001/DAY_001_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 1: இணையம் எவ்வாறு செயல்படுகிறது, Client, Server, DNS, HTTP & VS Code அமைப்பு

> **நோக்கம்:** கணினி நிரலாக்கம் (Coding) முன் அனுபவம் இல்லாதவர்களும் இணையத்தின் அடிப்படை செயல்பாட்டை எளிமையாகப் புரிந்துகொண்டு, முதல் HTML5 இணையப்பக்கத்தை உருவாக்குவது.

---

## 1. Client மற்றும் Server என்றால் என்ன? (ஏன் தேவை?)
- **Client (கிளையன்ட்):** உங்கள் மடிக்கணினி அல்லது மொபைலில் உள்ள Chrome / Edge போன்ற **உலாவி (Browser)**. இது இணையதளப் பக்கங்களைக் **கேட்கும் (Request)** மென்பொருள்.
- **Server (சர்வர்):** 24 மணி நேரமும் இணையத்தில் இணைக்கப்பட்டிருக்கும் சக்திவாய்ந்த கணினி. இது இணையதளத்தின் HTML, CSS, JavaScript, படங்கள் மற்றும் தரவுகளைச் **சேமித்து வைத்து, கேட்டவுடன் அனுப்பும் (Response)**.
- **ஏன் Server தேவை?** YouTube, Amazon, Instagram போன்ற கோடி கணக்கான கோப்புகளை உங்கள் மடிக்கணினியில் சேமிக்க முடியாது. அதனால் நிறுவனங்கள் Server-ல் சேமிக்கின்றன; Browser தேவையான பக்கத்தை மட்டும் நொடியில் பெற்றுக் காட்டுகிறது.

### நிஜ உலக உதாரணம்: உணவகம் (Restaurant Analogy)
- **நீங்கள் (User)** = உணவகத்திற்கு வந்த வாடிக்கையாளர்
- **Browser (Client)** = உங்கள் ஆர்டரை எடுத்துச் செல்லும் **Waiter**
- **Server** = உணவைத் தயாரிக்கும் **சமையலறை (Kitchen)**
- **HTML / Data** = மேஜைக்கு வரும் **உணவு (Response)**

---

## 2. IP Address மற்றும் DNS எவ்வாறு செயல்படுகிறது?
1. இணையத்தில் உள்ள ஒவ்வொரு கணினிக்கும் ஒரு தனிப்பட்ட எண் முகவரி உண்டு — அதுவே **IP Address** (எ.கா: \`142.250.190.46\`).
2. மனிதர்களால் எண்களை நினைவில் வைக்க முடியாது. அதனால் \`google.com\` என தட்டச்சு செய்கிறோம்.
3. **DNS (Domain Name System):** இணையத்தின் **தொலைபேசி புத்தகம் (Contacts App)**. \`google.com\` என்பதை \`142.250.190.46\` ஆக நொடியில் மாற்றித் தருகிறது.

---

## 3. URL அமைப்பு, HTTP vs HTTPS & Status Codes
\`\`\`text
https://www.msrportal.com/courses/mern?day=1
└──┬──┘ └────────┬────────┘ └─────┬─────┘ └─┬─┘
Protocol      Domain            Path     Query
\`\`\`
- **HTTP:** Client-ம் Server-ம் பேசிக்கொள்ளும் விதிமுறை.
- **HTTPS (🔒):** தரவுகளை **Encrypt** செய்து பாதுகாப்பாக அனுப்பும் முறை. கடவுச்சொல் / வங்கி தகவல்களை எப்போதும் \`https://\` தளத்தில் மட்டுமே உள்ளிட வேண்டும்.
- **முக்கிய Status Codes:**
  - \`200 OK\` → கோரிக்கை வெற்றி! பக்கம் கிடைத்தது.
  - \`404 Not Found\` → Server இயங்குகிறது, ஆனால் நீங்கள் கேட்ட கோப்பு/முகவரி இல்லை.
  - \`500 Internal Server Error\` → Server-க்குள் நிரல் பிழை ஏற்பட்டுள்ளது.

---

## 4. VS Code & Chrome DevTools (F12)
1. **VS Code Extensions:** \`Live Server\` (உள்ளூர் HTTP சர்வர் \`http://127.0.0.1:5500\` இயக்க) மற்றும் \`Prettier\` (குறியீட்டை அழகாக வடிவமைக்க) நிறுவவும். \`File → Auto Save\` இயக்கவும்.
2. **Chrome DevTools (\`F12\`):**
   - **Network Tab:** \`GET\` கோரிக்கைகள் மற்றும் \`200\` / \`404\` நிலைகளைப் பார்க்க.
   - **Elements Tab:** HTML வரிகளைத் தற்காலிகமாக மாற்றிச் சோதிக்க (Refresh செய்தால் Server-ன் அசல் கோப்பு திரும்ப வரும்).

---

## 5. பொதுவான தவறுகள் & சிறந்த நடைமுறைகள்
- ❌ \`index.html\`-ஐ Double-click செய்து \`file:///...\` முகவரியில் திறப்பது → ✅ எப்போதும் **Open with Live Server** பயன்படுத்தவும்.
- ❌ கோப்பு பெயரில் இடைவெளி விடுவது (\`My Page.HTML\`) → ✅ சிறிய எழுத்துகளில் (\`index.html\`, \`about-us.html\`) சேமிக்கவும்.
- ❌ \`<h1>\` தலைப்பை \`<head>\`-க்குள் போடுவது → ✅ கண்ணுக்குத் தெரியும் அனைத்தையும் \`<body>\`-க்குள் வைக்கவும்.`,
    keyTakeaways: [
      'Client (Browser) requests data; Server stores and sends responses.',
      'DNS translates human domain names (google.com) into numerical IP addresses.',
      'HTTPS encrypts data in transit; 200 = OK, 404 = Not Found, 500 = Server Error.',
      'Use VS Code Live Server (http://127.0.0.1:5500) instead of file:/// to test HTTP properly.',
      'Chrome DevTools (F12) Elements edits are temporary in browser memory only.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Valid HTML5 Starter Page (index.html)',
        language: 'html',
        code: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Day 1 - Hello Web</title>\n  </head>\n  <body>\n    <h1>Hello, MERN World!</h1>\n    <p>Served over HTTP via VS Code Live Server.</p>\n  </body>\n</html>`,
        expectedOutput: 'Browser tab shows "Day 1 - Hello Web"; page displays bold heading and paragraph with HTTP 200 OK in DevTools Network tab.',
        explanation: 'Use ! + Tab in VS Code to generate this boilerplate. Visible content always goes inside <body>.',
      },
      {
        title: 'Program 2: Structured Developer Bio Card',
        language: 'html',
        code: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Student Bio Card</title>\n  </head>\n  <body>\n    <h1>Aarav Patel</h1>\n    <p>Aspiring Full Stack MERN Developer</p>\n    <h2>Today's Checklist</h2>\n    <p>1. Client vs Server • 2. DNS &amp; HTTP • 3. DevTools F12</p>\n  </body>\n</html>`,
        expectedOutput: 'Clean heading hierarchy (h1 followed by h2) with readable paragraphs.',
        explanation: 'Establishes document outline before adding links and images on Day 2.',
      },
    ],
  },
  2: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-002/DAY_002_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 2: HTML5 உரை, இணைப்புகள் (Links), படங்கள் (Images) & File Paths

## 1. Headings & Semantic Text (\`<h1>\`–\`<h6>\`, \`<strong>\`, \`<em>\`)
- **\`<h1>\` முதல் \`<h6>\` வரை:** ஒரு புத்தகத்தின் தலைப்பு (\`<h1>\`), அத்தியாயங்கள் (\`<h2>\`), உட்பிரிவுகள் (\`<h3>\`) போன்றது. ஒரு பக்கத்தில் **ஒரே ஒரு \`<h1>\`** மட்டுமே இருக்க வேண்டும். எழுத்தின் அளவைச் சிறிதாக்க \`<h4>\` பயன்படுத்தக் கூடாது (அதற்கு Week 2-ல் CSS உள்ளது).
- **\`<strong>\` vs \`<b>\`:** \`<strong>\` என்பது *முக்கியமான தகவல்* என்பதை Screen Reader மற்றும் Google-க்கு உணர்த்தும்.
- **\`<em>\` vs \`<i>\`:** \`<em>\` என்பது வாக்கியத்தில் *அழுத்தம்* (Emphasis) கொடுக்கும்.
- **\`<br />\` & \`<hr />\`:** இவை **Void Elements** (முடிவு Tag இல்லை). \`<br />\` வரி முறிவுக்கும், \`<hr />\` பிரிப்புக் கோட்டிற்கும் பயன்படும்.

---

## 2. Hyperlinks (\`<a>\`) & பாதுகாப்பு
- **உள் பக்க இணைப்பு:** \`<a href="pages/about.html">About Me</a>\`
- **வெளிப்புற இணைப்பு (புதிய Tab):**
  \`<a href="https://react.dev" target="_blank" rel="noopener noreferrer">React Docs</a>\`
- **ஏன் \`rel="noopener noreferrer"\`?** புதிய Tab-ல் திறக்கும் வெளிப்புற தளம் உங்கள் அசல் பக்கத்தைக் கட்டுப்படுத்துவதை (\`window.opener\` security risk) இது தடுக்கிறது.

---

## 3. Images (\`<img>\`) & \`alt\` ஏன் கட்டாயம்?
\`\`\`html
<img src="./assets/avatar.svg" alt="Aarav Patel developer avatar" width="120" height="120" />
\`\`\`
1. பார்வைத் திறன் குறைந்தவர்களுக்கு Screen Reader \`alt\` உரையை வாசித்துக் காட்டும்.
2. படம் Load ஆகாமல் \`404\` வந்தால், \`alt\` உரை திரையில் தோன்றும்.
3. Google Image Search (SEO)-க்கு உதவும்.

---

## 4. Relative File Paths (மிக முக்கியம்!)
- \`about.html\` → அதே கோப்புறையில் (Same folder)
- \`pages/about.html\` → உள்ளே இருக்கும் \`pages\` கோப்புறையில்
- \`../index.html\` → **ஒரு கோப்புறை மேலே** சென்று \`index.html\`-ஐ எடுக்கும் (\`../\` = Parent folder).
- ❌ எப்போதும் \`C:\\Users\\...\` அல்லது \`\\\` (Backslash) பயன்படுத்தாதீர்கள்; இணையத்தில் \`/\` (Forward slash) மட்டுமே வேலை செய்யும்.`,
    keyTakeaways: [
      'Use one <h1> per page and follow heading hierarchy (h1 -> h2 -> h3).',
      'Always pair target="_blank" with rel="noopener noreferrer" for external link security.',
      'Every meaningful <img> needs descriptive alt text for accessibility and SEO.',
      'Use forward slashes (/) and relative paths (./, ../) — never C:\\ local drive paths.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe External Link & Relative Image',
        language: 'html',
        code: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">\n  Read MDN Docs\n</a>\n<img src="./assets/avatar.svg" alt="Developer profile avatar" width="120" height="120" />`,
        expectedOutput: 'Clicking the link opens MDN safely in a new tab; the SVG avatar renders with accessible alt fallback.',
        explanation: 'Demonstrates safe external navigation and relative asset embedding.',
      },
      {
        title: 'Program 2: Linking Back from Subfolder (pages/about.html)',
        language: 'html',
        code: `<h1>About Page</h1>\n<img src="../assets/avatar.svg" alt="Avatar" width="80" height="80" />\n<p><a href="../index.html">Back to Home</a></p>`,
        expectedOutput: 'Both the image and Home link resolve with 200 OK without 404 errors.',
        explanation: '../ steps up one directory from pages/ to the project root.',
      },
    ],
  },
  3: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-003/DAY_003_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 3: பட்டியல்கள் (Lists), அட்டவணைகள் (Tables) & Semantic HTML5

## 1. HTML பட்டியல்கள் (\`<ul>\`, \`<ol>\`, \`<li>\`)
- **\`<ul>\` (Unordered List):** வரிசை முக்கியமில்லாத பட்டியல் (எ.கா: மளிகைப் பட்டியல், Skills, Navigation Menu).
- **\`<ol>\` (Ordered List):** வரிசை முக்கியமான படிநிலைகள் (எ.கா: சமையல் செய்முறை, Setup Steps).
- **கட்டாய விதி:** \`<ul>\` அல்லது \`<ol>\` உள்ளே நேரடியாக \`<li>\` மட்டுமே இருக்க வேண்டும் (\`<h3>\` அல்லது \`<p>\` நேரடியாக வைக்கக் கூடாது).

---

## 2. HTML அட்டவணைகள் (\`<table>\`)
- கால அட்டவணை, மதிப்பெண் பட்டியல், Invoice போன்ற **2D தரவுகளுக்கு மட்டுமே** \`<table>\` பயன்படுத்தவும்.
- **❌ தவறு:** இணையதளத்தின் பக்கவாட்டு Column Layout உருவாக்க \`<table>\` பயன்படுத்தக் கூடாது (அதற்கு CSS Flexbox/Grid).
- \`<thead>\` (தலைப்பு வரிசை) + \`<th scope="col">\` + \`<tbody>\` (தரவு வரிசைகள்) + \`<tfoot>\` (மொத்த மதிப்பு).

---

## 3. Semantic HTML5 Landmarks (வீட்டு வரைபட உதாரணம்)
"அறை 1, அறை 2, அறை 3" (\`<div>\`) என்று பெயரிடுவதை விட, **"சமையலறை, படுக்கையறை, வரவேற்பறை"** எனப் பெயரிடுவது எளிதானது:
- \`<header>\`: பக்கத்தின் மேல் தலைப்பு & லோகோ
- \`<nav>\`: முக்கிய வழிசெலுத்தல் (Navigation Links)
- \`<main>\`: பக்கத்தின் முதன்மை உள்ளடக்கம் (**ஒரு பக்கத்தில் ஒன்று மட்டுமே!**)
- \`<section>\`: ஒரு கருப்பொருள் கொண்ட பகுதி
- \`<article>\`: தனித்து நிற்கக்கூடிய பதிவு (Blog card, Product card)
- \`<footer>\`: கீழ் பகுதி (Copyright, தொடர்பு விவரம்)`,
    keyTakeaways: [
      '<ul> and <ol> must only contain <li> as direct children.',
      'Use <table> strictly for 2D tabular data with <thead>, <tbody>, and <th scope="col">.',
      'Semantic landmarks (<header>, <nav>, <main>, <article>, <footer>) boost accessibility and SEO.',
      'Use only one <main> element per HTML document.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Semantic Navigation & Schedule Table',
        language: 'html',
        code: `<header>\n  <nav aria-label="Primary">\n    <ul>\n      <li><a href="index.html">Home</a></li>\n      <li><a href="pages/projects.html">Projects</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <table>\n    <thead><tr><th scope="col">Day</th><th scope="col">Topic</th></tr></thead>\n    <tbody><tr><td>Day 3</td><td>Semantic HTML5</td></tr></tbody>\n  </table>\n</main>`,
        expectedOutput: 'Accessible navigation menu and a 2-column semantic table inside <main>.',
        explanation: 'Replaces generic <div> tags with meaningful HTML5 landmarks.',
      },
    ],
  },
  4: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-004/DAY_004_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 4: HTML5 படிவங்கள் (Forms), Labels & Native Validation

## 1. \`<form>\`, \`name\` & \`method\`
- **காகித விண்ணப்பப் படிவம் (Analogy):** ஒவ்வொரு பெட்டிக்கும் மேலே ஒரு பெயர் (\`name="email"\`) இருந்தால் மட்டுமே, விண்ணப்பத்தைப் பெறுபவருக்கு எந்த பதில் எதற்குரியது எனத் தெரியும். \`name\` இல்லையெனில் Browser அந்தத் தகவலை Server-க்கு அனுப்பாது!
- **\`method="get"\` vs \`method="post"\`:** Search Bar-க்கு \`GET\` பயன்படுத்தலாம்; Login, Password, Contact Form போன்றவற்றிற்கு எப்போதும் **\`method="post"\`** மட்டுமே பயன்படுத்த வேண்டும் (\`GET\` கடவுச்சொல்லை URL-ல் காட்டிவிடும்!).

---

## 2. \`<label for="...">\` + \`id\` இணைப்பு
- **❌ \`placeholder\` ஒரு Label அல்ல!** Type செய்யத் தொடங்கியவுடன் மறைந்துவிடும்.
- ✅ \`<label for="user-email">Email</label>\` + \`<input id="user-email" name="email" type="email" />\` இணைத்தால் Label-ஐ கிளிக் செய்தாலே Input Focus ஆகும், Screen Reader-ம் சரியாக வாசிக்கும்.

---

## 3. Input வகைகள் & Validation
- \`type="email"\` (மொபைலில் \`@\` Keyboard திறக்கும்), \`type="password"\`, \`type="number"\`.
- **Radio Buttons:** ஒன்றை மட்டும் தேர்ந்தெடுக்க அனைத்திற்கும் **ஒரே \`name\`** கொடுக்க வேண்டும்.
- **Validation & Security:** \`required\`, \`minlength="6"\` ஆகியவை பயனருக்கு உடனடி உதவி (**UX**) மட்டுமே; DevTools-ல் யாரும் மாற்றலாம் என்பதால் Month 3-ல் Server Validation கட்டாயம் செய்வோம்.`,
    keyTakeaways: [
      'Always pair <label for="x"> with <input id="x"> — never rely on placeholder alone.',
      'Every submittable input requires a name attribute.',
      'Use method="post" for login/contact forms; never expose sensitive fields in GET URLs.',
      'HTML validation improves UX; backend validation (Month 3) provides real security.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Accessible Contact Form with Validation',
        language: 'html',
        code: `<form action="/contact" method="post">\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required />\n  <label for="msg">Message</label>\n  <textarea id="msg" name="message" minlength="10" required></textarea>\n  <button type="submit">Send</button>\n</form>`,
        expectedOutput: 'Browser blocks empty or malformed email submission and focuses the invalid field.',
        explanation: 'Demonstrates accessible label pairing, POST method, and native HTML5 validation.',
      },
    ],
  },
  5: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-005/DAY_005_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 5: Multimedia, SEO Meta Tags & Accessibility (a11y)

## 1. \`<figure>\`, \`<figcaption>\`, \`<audio>\`, \`<video>\` & \`<iframe>\`
- படங்கள் அல்லது வரைபடங்களுக்குக் கீழே விளக்க உரை சேர்க்க \`<figure>\` + \`<figcaption>\` பயன்படுத்தவும்.
- \`<audio controls>\` & \`<video controls>\` பயன்படுத்தும்போது \`autoplay\` தவிர்க்கவும்.
- \`<iframe>\` (YouTube/Maps) சேர்க்கும்போது Screen Reader-க்காக **\`title="..."\`** மற்றும் வேகத்திற்கு \`loading="lazy"\` சேர்க்கவும்.

---

## 2. SEO & Open Graph (\`<head>\` Meta Tags)
- **Google Search Snippet:** \`<meta name="description" content="..." />\` (140–160 எழுத்துகள்).
- **WhatsApp / LinkedIn Preview Card:** \`<meta property="og:title" ... />\`, \`<meta property="og:description" ... />\`.

---

## 3. Web Accessibility (சக்கர நாற்காலி சாய்வுதளம் — Wheelchair Ramp Analogy)
சாய்வுதளம் மாற்றுத்திறனாளிகளுக்கு மட்டுமல்ல, அனைவருக்கும் உதவுவது போல, Accessible HTML அனைவருக்கும் பயன்படும்:
1. \`<html lang="en">\` கட்டாயம் சேர்க்கவும்.
2. \`"Click here"\` என எழுதாமல் \`"Download MERN Syllabus PDF"\` எனத் தெளிவாக எழுதவும்.
3. Mouse இல்லாமல் **\`Tab\` & \`Enter\`** விசைகளால் முழு பக்கத்தையும் சோதிக்கவும்.
4. Chrome DevTools → **Lighthouse** மூலம் Accessibility & SEO 90+ மதிப்பெண் பெறுகிறதா எனச் சரிபார்க்கவும்.`,
    keyTakeaways: [
      'Use <figure> and <figcaption> for captioned diagrams and portraits.',
      'Add <meta name="description"> for Google SEO and og: tags for WhatsApp/LinkedIn previews.',
      'Always add title="..." to <iframe> and write descriptive link text instead of "Click here".',
      'Run Chrome DevTools Lighthouse to verify Accessibility & SEO scores >= 90.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: SEO + Open Graph <head> & Captioned <figure>',
        language: 'html',
        code: `<head>\n  <meta name="description" content="MERN Stack Portfolio of Aarav Patel." />\n  <meta property="og:title" content="Aarav Patel | MERN Developer" />\n</head>\n<figure>\n  <img src="./assets/avatar.svg" alt="Aarav Patel avatar" width="120" height="120" />\n  <figcaption>Aarav Patel — MERN Trainee</figcaption>\n</figure>`,
        expectedOutput: 'Lighthouse SEO & Accessibility checks pass cleanly with rich link metadata.',
        explanation: 'Combines search engine metadata, social share previews, and semantic figure captions.',
      },
    ],
  },
  6: {
    pptUrl: '/api/v1/curriculum/month-01/week-01/day-006/DAY_006_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 6: Terminal அடிப்படைகள், Git & GitHub முழு வழிகாட்டி

## 1. Terminal கட்டளைகள் (VS Code: \`Ctrl + ~\`)
- \`pwd\` → நான் இப்போது எந்தக் கோப்புறையில் இருக்கிறேன்?
- \`ls\` → இந்தக் கோப்புறைக்குள் என்னென்ன கோப்புகள் உள்ளன?
- \`cd folder-name\` → உள்ளே செல்ல (\`cd ..\` → ஒரு படி மேலே செல்ல).

---

## 2. Git vs. GitHub (விளையாட்டு Save & Cloud)
- **Git:** உங்கள் கணினியில் இயங்கும் Version Control. ஒவ்வொரு மாற்றத்தையும் **Save Checkpoint** ஆகப் பதிவு செய்யும்.
- **GitHub:** உங்கள் Git பதிவுகளை Cloud-ல் சேமித்து, நிறுவனங்களுக்குக் காட்டவும் குழுவாகப் பணியாற்றவும் உதவும் இணையதளம்.

---

## 3. 3-படி Git செயல்முறை (Packing a Moving Box Analogy)
1. **Working Directory:** மேஜையில் பொருட்களைத் தயார் செய்தல் (கோப்புகளை Edit செய்தல்).
2. **\`git add .\` (Staging Area):** தேர்ந்தெடுத்த கோப்புகளைப் பெட்டிக்குள் அடுக்குதல்.
3. **\`git commit -m "feat: add contact form"\`:** பெட்டியை மூடி Label ஒட்டுதல் (நிரந்தர Snapshot).
4. **\`git push -u origin main\`:** பெட்டியை GitHub Cloud-க்கு அனுப்புதல்.

---

## 4. \`.gitignore\` & பொதுவான தவறுகள்
- ❌ \`Desktop\` அல்லது \`C:\\Users\`-ல் \`git init\` இயக்குவது → ✅ முதலில் \`pwd\` சரிபார்த்து Project folder-க்குள் மட்டும் இயக்கவும்.
- ❌ \`.env\` (Passwords) அல்லது \`node_modules/\` Upload செய்வது → ✅ \`.gitignore\` கோப்பில் சேர்த்துத் தடுக்கவும்.`,
    keyTakeaways: [
      'Always run pwd before git init so you never initialize Git on Desktop.',
      'Use git status frequently to inspect modified, staged, and untracked files.',
      'Stage with git add . before saving a snapshot with git commit -m "...".',
      'Protect secrets (.env) and heavy folders (node_modules/) in .gitignore.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Complete First Git Commit & Push Sequence',
        language: 'bash',
        code: `pwd\ngit init\ngit status\ngit add .\ngit commit -m "feat: add semantic HTML5 portfolio"\ngit log --oneline\ngit push -u origin main`,
        expectedOutput: 'Creates a clean commit snapshot and pushes main branch to GitHub.',
        explanation: 'Standard daily Git workflow used across all 24 weeks of the MERN program.',
      },
    ],
  },
  7: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-007/DAY_007_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 7: CSS3 Selectors, வண்ணங்கள், Typography & Specificity (தமிழ் விளக்கம்)

> **நோக்கம்:** Week 1-ல் உருவாக்கிய Semantic HTML5 பக்கங்களுக்கு வெளிப்புற CSS3 மூலம் வண்ணங்கள், எழுத்துருக்கள் (Typography), மற்றும் Interactive \`:hover\` / \`:focus\` வடிவமைப்பைச் சேர்த்தல்.

---

## 1. CSS என்றால் என்ன? (வீட்டு எலும்புக்கூடு vs உள் அலங்காரம்)
- **HTML** = வீட்டின் சுவர்கள் மற்றும் அறைகள் (கட்டமைப்பு).
- **CSS (Cascading Style Sheets)** = வண்ணப்பூச்சு (Paint), விளக்குகள், மற்றும் எழுத்துப் பலகைகள் (அலங்காரம்).
- **External CSS (\`<link rel="stylesheet" href="css/styles.css" />\`):** ஒரே ஒரு CSS கோப்பை 50+ HTML பக்கங்களில் பயன்படுத்தலாம் — இதுவே **தொழில்துறை தரநிலை**.

---

## 2. Selectors & Specificity (எந்த விதி வெற்றி பெறும்?)
1. **Element (\`p { ... }\`):** மதிப்பு **1**.
2. **Class (\`.card { ... }\`):** மதிப்பு **10** (95% இடங்களில் இதையே பயன்படுத்துங்கள்!).
3. **Pseudo-class (\`.btn:hover\`, \`input:focus\`):** மதிப்பு **10** (Mouse மீது வைக்கும்போது / Tab அழுத்தும்போது நிறம் மாறும்).
4. **ID (\`#hero { ... }\`):** மதிப்பு **100** (தனிப்பட்ட கூறு; Styling-க்கு தவிர்க்கவும்).
5. **Cascade விதி:** ஒரே மதிப்பு கொண்ட இரண்டு விதிகள் இருந்தால், **கடைசியாக எழுதப்பட்ட விதி** வெற்றி பெறும்!

---

## 3. வண்ணங்கள் & \`rem\` Typography
- **வண்ணங்கள்:** Hex (\`#1d4ed8\`), \`rgba(37, 99, 235, 0.1)\` (Transparency), HSL.
- **\`rem\` அலகு:** \`1rem = 16px\`. பயனர் Browser Zoom செய்தாலும் \`rem\` அழகாகப் பொருந்தும். \`line-height: 1.6\` வாசிப்பை எளிதாக்கும்.

---

## 4. பொதுவான தவறுகள்
- ❌ Class selector-ல் புள்ளி (\`.\`) மறப்பது (\`card {}\` → \`✅ .card {}\`).
- ❌ Property முடிவில் Semicolon (\`;\`) மறப்பது.
- ❌ \`pages/\` கோப்புறையிலிருந்து \`../css/styles.css\` கொடுக்க மறப்பது (\`404\`).`,
    keyTakeaways: [
      'Use External CSS (<link rel="stylesheet" href="css/styles.css" />) for multi-page consistency.',
      'Prefer reusable .class selectors (specificity 10) over #id selectors (100).',
      'Specificity order: Inline (1000) > ID (100) > Class/:hover (10) > Element (1).',
      'Use rem for scalable typography and unitless line-height: 1.6 for readability.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: External CSS Selectors & :hover State',
        language: 'css',
        code: `body {\n  font-family: system-ui, sans-serif;\n  background-color: #f8fafc;\n  color: #0f172a;\n  line-height: 1.6;\n}\n.btn {\n  background-color: #1d4ed8;\n  color: #ffffff;\n  font-size: 1rem;\n}\n.btn:hover {\n  background-color: #1e40af;\n}`,
        expectedOutput: 'Clean slate background, high-contrast dark text, and blue button that darkens on hover.',
        explanation: 'Demonstrates reusable class selectors and interactive pseudo-class states.',
      },
    ],
  },
  8: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-008/DAY_008_PRESENTATION.pptx',
    tamilNotesMarkdown: `# நாள் 8: CSS Box Model, Display & Positioning (தமிழ் விளக்கம்)

> **நோக்கம்:** ஒவ்வொரு HTML கூறும் ஒரு செவ்வகப் பெட்டி (Box) என்பதைப் புரிந்துகொண்டு, இடைவெளி (Padding/Margin), \`border-box\`, Sticky Navbar, மற்றும் Corner Badge உருவாக்குவது.

---

## 1. CSS Box Model (சட்டமிட்ட ஓவியம் — Framed Painting Analogy)
1. **Content:** நடுவில் உள்ள ஓவியம் (\`width\` × \`height\`).
2. **Padding:** ஓவியத்திற்கும் சட்டத்திற்கும் நடுவே உள்ள உள் மெத்தை (\`padding: 1.5rem\`).
3. **Border:** மரச் சட்டம் (\`border: 1px solid #cbd5e1\`).
4. **Margin:** இரண்டு ஓவியங்களுக்கு நடுவே உள்ள வெளிப்புறச் சுவர் இடைவெளி (\`margin-bottom: 1.5rem\`).

### \`box-sizing: border-box\` ஏன் கட்டாயம்?
இயல்பாக \`width: 300px; padding: 20px;\` கொடுத்தால் மொத்த அகலம் \`340px\` ஆகிவிடும்! ஆனால்:
\`*, *::before, *::after { box-sizing: border-box; }\` சேர்த்தால், மொத்த அகலம் எப்போதும் **\`300px\`** ஆகவே இருக்கும்.

---

## 2. \`display\` பண்பு (\`block\` vs \`inline\` vs \`inline-block\`)
- **\`block\` (\`div\`, \`p\`, \`section\`):** புதிய வரியில் தொடங்கும்; \`width\`/\`height\` ஏற்கும்.
- **\`inline\` (\`a\`, \`span\`):** ஒரே வரியில் இருக்கும்; ஆனால் \`width\`/\`height\` **வேலை செய்யாது**.
- **\`inline-block\`:** ஒரே வரியில் பக்கவாட்டில் இருக்கும் + \`padding\` மற்றும் \`width\` ஏற்கும் (Nav Pill-களுக்குச் சிறந்தது!).

---

## 3. \`position\` & \`z-index\`
- **\`relative\`:** \`absolute\` பிள்ளைகளுக்கு **நங்கூரம் (Anchor)** போலச் செயல்படும்.
- **\`absolute\`:** \`relative\` பெற்றோரின் மூலையில் Badge ஒட்ட (\`top: 12px; right: 12px;\`).
- **\`sticky\`:** Scroll செய்யும்போது \`top: 0\`-ல் ஒட்டி நிற்கும் (Sticky Navbar).
- **\`fixed\`:** திரையின் ஒரு மூலையில் எப்போதும் நிற்கும் (Chat Button).`,
    keyTakeaways: [
      'Box Model layers from inside out: Content -> Padding -> Border -> Margin.',
      'Always start CSS with *, *::before, *::after { box-sizing: border-box; }.',
      'Use max-width + margin: 0 auto to center page containers cleanly.',
      'Always put position: relative on a parent card before using position: absolute on a badge.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Centered Container & Positioned Card Badge',
        language: 'css',
        code: `*, *::before, *::after { box-sizing: border-box; }\n.container { max-width: 960px; margin: 0 auto; padding: 1.5rem; }\n.product-card {\n  position: relative;\n  padding: 1.5rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}`,
        expectedOutput: 'Centered 960px layout with padded card and corner badge pinned inside the card.',
        explanation: 'Combines border-box, margin auto centering, and relative/absolute anchoring.',
      },
    ],
  },
  9: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-009/DAY_009_PRESENTATION.pptx',
    tamilNotesMarkdown: `### 1. CSS Flexbox என்றால் என்ன? (What is Flexbox?)
- **1D Layout System:** Flexbox என்பது ஒரு **One-Dimensional (1D)** layout system. அதாவது, items-ஐ ஒரே நேரத்தில் **Row** (கிடைமட்டமாக) அல்லது **Column** (செங்குத்தாக) வரிசைப்படுத்த உதவும்.
- **Flex Container vs Flex Items:** Parent element-க்கு \`display: flex;\` கொடுத்தால் அது **Flex Container** ஆகும். அதன் நேரடி குழந்தைகள் (direct children) **Flex Items** ஆகும்.

### 2. முக்கியமான Axes (Main Axis & Cross Axis)
- **Main Axis:** \`flex-direction\` எந்த திசையில் உள்ளதோ அதுவே Main Axis (\`row\` என்றால் horizontal, \`column\` என்றால் vertical).
- **Cross Axis:** Main Axis-க்கு செங்குத்தாக (perpendicular) இருக்கும் அச்சு Cross Axis.
- **\`justify-content\`** (Main Axis alignment): \`flex-start\`, \`center\`, \`flex-end\`, \`space-between\`, \`space-around\`, \`space-evenly\`.
- **\`align-items\`** (Cross Axis alignment): \`stretch\`, \`flex-start\`, \`center\`, \`flex-end\`, \`baseline\`.

### 3. Flex Wrapping & Item Properties
- **\`flex-wrap: wrap;\`:** இடம் போதாதபோது items அடுத்த வரிக்கு செல்ல உதவும்.
- **\`gap\`:** Items-க்கு இடையே சீரான இடைவெளி (\`gap: 1rem;\`) கொடுக்க margin-க்கு பதிலாகப் பயன்படுகிறது.
- **\`flex: 1\` (\`flex-grow\`, \`flex-shrink\`, \`flex-basis\`):** மீதமுள்ள இடத்தை items எப்படிப் பகிர்ந்து கொள்ள வேண்டும் என்பதைத் தீர்மானிக்கிறது.
- **நெடுஞ்சாலை (Navbar) & Card Row:** \`justify-content: space-between; align-items: center;\` கொண்டு responsive navbar எளிதாக உருவாக்கலாம்.`,
    keyTakeaways: [
      'Flexbox is a 1D layout model ideal for navbars, toolbars, centering, and card rows.',
      'justify-content aligns along the Main Axis; align-items aligns along the Cross Axis.',
      'Use gap instead of margin hacks to space flex items cleanly.',
      'flex: 1 (grow: 1, shrink: 1, basis: 0%) distributes remaining space equally.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Responsive Flex Navbar',
        language: 'css',
        code: `.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 2rem;\n  background: #0f172a;\n  color: #fff;\n}\n.nav-links {\n  display: flex;\n  gap: 1.5rem;\n  list-style: none;\n}`,
        expectedOutput: 'Brand logo on the left, evenly spaced navigation links vertically centered on the right.',
        explanation: 'Uses space-between on the navbar container and gap on the inner flex link list.',
      },
      {
        title: 'Program 2: Equal-Height Flex Card Row',
        language: 'css',
        code: `.card-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.25rem;\n}\n.card {\n  flex: 1 1 260px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}`,
        expectedOutput: 'Wrapping responsive cards that stay equal height and pin footer buttons to the bottom.',
        explanation: 'Combines flex-basis 260px with nested column flex inside each card.',
      },
    ],
  },
  10: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-010/DAY_010_PRESENTATION.pptx',
    tamilNotesMarkdown: `### 1. CSS Grid & Responsive Design (2D Layout & Media Queries)
- **2D Layout System:** Flexbox 1D என்றால், **CSS Grid** என்பது **Two-Dimensional (2D)** layout system. ஒரே நேரத்தில் **Rows மற்றும் Columns** இரண்டையும் கட்டுப்படுத்தலாம்.
- **\`fr\` Unit (Fractional Unit):** Available space-ஐ விகிதாச்சாரப்படி பிரிக்க \`1fr 2fr 1fr\` எனப் பயன்படுத்தலாம்.

### 2. Zero-Media-Query Responsive Grid
- **\`repeat(auto-fit, minmax(260px, 1fr))\`:** இது நவீன CSS-இன் மிகச் சிறந்த trick! Screen அளவுக்கு ஏற்ப தானாகவே 1, 2, 3, அல்லது 4 columns-ஆக மாறும்; தனி Media Query தேவையில்லை.
- **\`grid-template-areas\`:** Page layout-ஐ (\`header\`, \`sidebar\`, \`main\`, \`footer\`) வரைபடம் போலப் பெயரிட்டு அமைக்கலாம்.

### 3. Mobile-First Media Queries
- சிறிய screen (Mobile) styles-ஐ முதலில் எழுதி, பெரிய screen-களுக்கு **\`@media (min-width: 768px)\`** மற்றும் **\`@media (min-width: 1024px)\`** சேர்ப்பதே **Mobile-First** அணுகுமுறை.
- **Responsive Units:** \`%\`, \`rem\`, \`vw\`, \`vh\`, மற்றும் \`clamp(1rem, 2.5vw, 2rem)\` மூலம் fluid typography அமைக்கலாம்.`,
    keyTakeaways: [
      'CSS Grid excels at 2D page layouts (rows + columns simultaneously).',
      'repeat(auto-fit, minmax(260px, 1fr)) creates responsive card grids without media queries.',
      'Mobile-first CSS writes base mobile styles first and enhances upward with min-width media queries.',
      'grid-template-areas makes complex dashboard layouts readable and easy to rearrange.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Auto-Fit Responsive Card Grid',
        language: 'css',
        code: `.grid-gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n}`,
        expectedOutput: 'Cards automatically reflow from 1 column on mobile to 3-4 columns on desktop.',
        explanation: 'auto-fit collapses empty tracks and minmax ensures cards never shrink below 250px.',
      },
      {
        title: 'Program 2: Mobile-First Dashboard Layout',
        language: 'css',
        code: `.dashboard {\n  display: grid;\n  grid-template-areas: "header" "main" "sidebar" "footer";\n  gap: 1rem;\n}\n@media (min-width: 768px) {\n  .dashboard {\n    grid-template-columns: 240px 1fr;\n    grid-template-areas: "header header" "sidebar main" "footer footer";\n  }\n}`,
        expectedOutput: 'Single-column stacked layout on mobile; 240px sidebar + main area on tablet/desktop.',
        explanation: 'Uses named grid areas rearranged inside a min-width: 768px media query.',
      },
    ],
  },
  11: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-011/DAY_011_PRESENTATION.pptx',
    tamilNotesMarkdown: `### 1. Tailwind CSS என்றால் என்ன? (Utility-First CSS)
- **Utility-First Approach:** தனித்தனி CSS class பெயர்கள் (\`.btn-primary\`, \`.card-box\`) எழுதுவதற்குப் பதிலாக, HTML-லேயே சிறிய utility classes (\`px-4 py-2 bg-indigo-600 text-white rounded-lg\`) பயன்படுத்துவது Tailwind CSS ஆகும்.
- **வேகம் & Consistency:** 4px spacing scale (\`p-1\` = 4px, \`p-4\` = 16px) மற்றும் சீரான color palette (\`slate-900\`, \`indigo-600\`) உடனடியாகக் கிடைக்கும்.

### 2. Tailwind-இல் Flexbox, Grid & Responsive Prefixes
- **Flex & Grid:** \`flex items-center justify-between gap-4\` மற்றும் \`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6\`.
- **Responsive Breakpoints (Mobile-First):**
  - Default (prefix இல்லை) = Mobile
  - \`sm:\` (640px+), \`md:\` (768px+), \`lg:\` (1024px+), \`xl:\` (1280px+)
- **Interactive States:** \`hover:bg-indigo-700\`, \`focus:ring-2\`, \`active:scale-95\`, \`transition\`.

### 3. Dark Mode & Arbitrary Values
- **\`dark:\` Prefix:** \`dark:bg-slate-900 dark:text-slate-100\` மூலம் எளிதாக Dark Mode சேர்க்கலாம்.
- **Arbitrary Values:** தேவைப்பட்டால் \`w-[340px]\` அல்லது \`bg-[#1e293b]\` என சதுர அடைப்புக்குறிக்குள் துல்லியமான மதிப்புகளைக் கொடுக்கலாம்.`,
    keyTakeaways: [
      'Tailwind CSS applies single-purpose utility classes directly in HTML for rapid UI building.',
      'Responsive prefixes (sm:, md:, lg:) follow mobile-first min-width breakpoints.',
      'State variants (hover:, focus:, dark:) remove the need to write custom CSS pseudo-classes.',
      'Consistent spacing (4px scale) and color tokens prevent design drift across large teams.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Tailwind Responsive Feature Grid',
        language: 'html',
        code: `<section class="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">\n  <article class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">\n    <h3 class="text-lg font-bold text-slate-900">Fast Development</h3>\n    <p class="mt-2 text-sm text-slate-600">Build responsive UIs without context switching.</p>\n  </article>\n</section>`,
        expectedOutput: '1-column mobile, 2-column tablet, 3-column desktop card grid with hover elevation.',
        explanation: 'Combines grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with spacing and shadow utilities.',
      },
      {
        title: 'Program 2: Tailwind Accessible CTA Button',
        language: 'html',
        code: `<button class="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 active:scale-95 transition">\n  Enroll Now\n</button>`,
        expectedOutput: 'Indigo button with hover darkening, keyboard focus ring, and subtle press feedback.',
        explanation: 'Uses hover, focus, and active state prefixes in one utility list.',
      },
    ],
  },
  12: {
    pptUrl: '/api/v1/curriculum/month-01/week-02/day-012/DAY_012_PRESENTATION.pptx',
    tamilNotesMarkdown: `### 1. Project Lab P01: Responsive Developer Portfolio
- **நோக்கம்:** Week 1 & Week 2-இல் கற்ற **Semantic HTML5**, **CSS Box Model**, **Flexbox**, **CSS Grid**, மற்றும் **Mobile-First Media Queries** அனைத்தையும் ஒருங்கிணைத்து ஒரு முழுமையான **Developer Portfolio Website** உருவாக்குதல்.

### 2. Portfolio Architecture & Sections
1. **Sticky Semantic Header & Navbar (Flexbox):** Brand logo + navigation links (\`About\`, \`Skills\`, \`Projects\`, \`Contact\`).
2. **Hero Section (Flex/Grid):** சுய அறிமுகம், CTA buttons, மற்றும் profile card.
3. **Skills Grid (CSS Grid):** \`repeat(auto-fit, minmax(220px, 1fr))\` கொண்டு Frontend, Backend, Tools cards.
4. **Projects Showcase (CSS Grid + Flexbox):** ஒவ்வொரு project card-இலும் image, description, tech tags, மற்றும் Live/GitHub links.
5. **Accessible Contact Form & Footer:** Proper \`<label>\`, \`required\`, focus states, மற்றும் semantic \`<footer>\`.

### 3. Quality & Accessibility Checklist
- ஒரே ஒரு \`<h1>\`, சரியான heading hierarchy (\`h1 -> h2 -> h3\`).
- Keyboard Tab navigation மற்றும் visible \`:focus-visible\` outline.
- 375px (Mobile), 768px (Tablet), 1280px (Desktop) ஆகிய மூன்று அளவுகளிலும் horizontal scroll (\`overflow-x\`) இல்லாமல் இருக்க வேண்டும்.`,
    keyTakeaways: [
      'P01 integrates Semantic HTML5, CSS Variables, Flexbox, and CSS Grid into one production portfolio.',
      'Use Flexbox for 1D navbars and tag pills; use CSS Grid for 2D project and skill galleries.',
      'Accessibility requires semantic landmarks, alt text, form labels, and visible focus outlines.',
      'Verify zero horizontal overflow across 375px, 768px, and 1280px viewports before shipping.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: CSS Design Tokens & Smooth Scroll Base',
        language: 'css',
        code: `:root {\n  --bg: #0f172a;\n  --surface: #1e293b;\n  --accent: #38bdf8;\n  --text: #f8fafc;\n}\nhtml { scroll-behavior: smooth; }\nbody { margin: 0; font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }`,
        expectedOutput: 'Consistent dark-slate portfolio theme with smooth anchor scrolling.',
        explanation: 'Centralizes theme colors in :root custom properties for maintainability.',
      },
      {
        title: 'Program 2: Portfolio Projects Showcase Grid',
        language: 'css',
        code: `.projects-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n}\n.project-card {\n  background: var(--surface);\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}`,
        expectedOutput: 'Responsive project cards that align action links cleanly at the bottom.',
        explanation: 'Pairs CSS Grid auto-fit columns with a vertical Flexbox card interior.',
      },
    ],
  },
};

export function enrichLesson(dayNumber, monthNumber, weekNumber, title) {
  if (RICH_DAYS[dayNumber]) {
    return RICH_DAYS[dayNumber];
  }
  const authored = AUTHORED_DAYS[dayNumber];
  if (authored) {
    const mPad = String(monthNumber).padStart(2, '0');
    const wPad = String(weekNumber).padStart(2, '0');
    const dPad = String(dayNumber).padStart(3, '0');
    return {
      pptUrl: `/api/v1/curriculum/month-${mPad}/week-${wPad}/day-${dPad}/DAY_${dPad}_PRESENTATION.pptx`,
      tamilNotesMarkdown: authored.tamilNotesMarkdown,
      keyTakeaways: authored.keyTakeaways,
      practicePrograms: authored.practicePrograms,
    };
  }
  return {
    pptUrl: '',
    tamilNotesMarkdown: `# நாள் ${dayNumber}: ${title} (விரிவான தமிழ் வழிகாட்டி)

- **மாதம் / வாரம்:** மாதம் ${monthNumber} • வாரம் ${weekNumber} • நாள் ${dayNumber}
- **தலைப்பு:** ${title}

---

## 1. கருத்து அறிமுகம் & ஏன் தேவைப்படுகிறது?
**${title}** என்பது 6-மாத MERN Stack பயிற்சியின் முக்கிய அங்கமாகும். பெரிய இணையதளங்கள் மற்றும் SaaS செயலிகளில் தரவுகளைச் சரியாகக் கையாளவும், வேகமான மற்றும் பாதுகாப்பான மென்பொருளை உருவாக்கவும் இது பயன்படுகிறது.

## 2. படிப்படியான கற்றல் முறை (2.5 – 3 மணி நேர வகுப்பு)
1. **முந்தைய பாட மீள்பார்வை (15 நிமிடம்):** நேற்றைய கருத்துகளுடன் இன்றைய பாடத்தை இணைத்தல்.
2. **அடிப்படைக் கருத்து & உதாரணம் (40 நிமிடம்):** நிஜ உலக உதாரணத்துடன் Syntax விளக்கம்.
3. **3 நேரடி செய்முறைகள் (50 நிமிடம்):** எளிய உதாரணம் → நடுத்தர உதாரணம் → நிஜ உலக Project பயன்பாடு.
4. **பயிற்சி & பிழை திருத்தம் (45 நிமிடம்):** Chrome DevTools / Terminal மூலம் பிழைகளைக் கண்டறிந்து சரிசெய்தல்.

## 3. பொதுவான தவறுகள் & சிறந்த நடைமுறைகள்
- ❌ Syntax மற்றும் Data Flow புரியாமல் Copy-Paste செய்வது.
- ✅ சிறிய சிறிய பகுதிகளாகச் சோதித்து (Test), \`.env\` ரகசியங்களைப் பாதுகாத்து, Git-ல் Commit செய்வது.`,
    keyTakeaways: [
      `Understand why ${title} is used in production MERN applications.`,
      `Apply clean syntax and modular structure when building with ${title}.`,
      `Debug common edge cases and verify outputs before committing to Git.`,
    ],
    practicePrograms: [
      {
        title: `Day ${dayNumber} Starter Practice: ${title}`,
        language: monthNumber >= 2 ? 'javascript' : 'html',
        code:
          monthNumber >= 2
            ? `// Day ${dayNumber}: ${title}\nfunction practiceCheck(topic) {\n  return \`Practicing: \${topic}\`;\n}\nconsole.log(practiceCheck(${JSON.stringify(title)}));`
            : `<!-- Day ${dayNumber}: ${title} -->\n<section>\n  <h2>${title}</h2>\n  <p>Hands-on practice workspace ready.</p>\n</section>`,
        expectedOutput: `Practicing: ${title}`,
        explanation: `Starter template for Day ${dayNumber} hands-on lab.`,
      },
    ],
  };
}
