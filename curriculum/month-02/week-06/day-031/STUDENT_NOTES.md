# Day 31: Why React? Virtual DOM, Vite Setup & Project Structure

**Schedule:** Month 2 • Week 6 • Day 31 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Understand why component-based UI libraries replaced manual DOM manipulation, how React Virtual DOM reconciliation works, and scaffold fast React apps with Vite.

## 2. Key Takeaways
- React is declarative: describe the UI for a given state and React updates the DOM efficiently.
- Components are reusable, self-contained UI building blocks.
- Vite provides instant dev server startup and sub-second Hot Module Replacement (HMR).
- src/main.jsx mounts the root <App /> component into #root in index.html.

## 3. Hands-On Practice Programs
### Program 1: Minimal React Root Entry (main.jsx)
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>
);
```
- **Expected Output:** `Mounts the React App inside #root with StrictMode development checks.`
- **Explanation:** Standard React 18/19 Vite entry point.

### Program 2: First Functional Component
```jsx
export default function WelcomeBanner() {
  return (
    <section className="p-6 bg-indigo-600 text-white rounded-xl">
      <h1>Welcome to MSR React Track</h1>
    </section>
  );
}
```
- **Expected Output:** `Renders a styled welcome banner component.`
- **Explanation:** React components are PascalCase functions returning JSX.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Why React? Virtual DOM & Vite
- **Manual DOM vs Declarative React:** Vanilla JS-இல் ஒவ்வொரு மாற்றத்திற்கும் DOM-ஐத் தேடி மாற்ற வேண்டும். React-இல் "State எப்படி இருக்கிறதோ, UI அப்படி இருக்கும்" எனக் கூறினால் போதும்!
- **Virtual DOM:** React நினைவகத்தில் ஒரு Virtual DOM வைத்து, மாறிய பகுதிகளை மட்டும் (diffing) உண்மையான DOM-இல் update செய்யும்.
- **Vite Setup:** `npm create vite@latest my-app -- --template react` — மிக வேகமான HMR (Hot Module Replacement) தருகிறது.
