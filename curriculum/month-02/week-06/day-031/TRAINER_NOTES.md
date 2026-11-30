# Trainer Notes — Day 31: Why React? Virtual DOM, Vite Setup & Project Structure

**Schedule:** Month 2 • Week 6 • Day 31 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Understand why component-based UI libraries replaced manual DOM manipulation, how React Virtual DOM reconciliation works, and scaffold fast React apps with Vite.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- React is declarative: describe the UI for a given state and React updates the DOM efficiently.
- Components are reusable, self-contained UI building blocks.
- Vite provides instant dev server startup and sub-second Hot Module Replacement (HMR).
- src/main.jsx mounts the root <App /> component into #root in index.html.

## Live Demo Code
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
