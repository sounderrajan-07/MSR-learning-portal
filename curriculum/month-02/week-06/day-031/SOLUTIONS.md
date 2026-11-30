# Solutions — Day 31: Why React? Virtual DOM, Vite Setup & Project Structure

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
