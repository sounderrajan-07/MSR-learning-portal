# Teaching Script — Day 47: React Context API for Theme & Auth State

## Opening Hook (5 min)
"Today on Day 47, we master **React Context API for Theme & Auth State** — Eliminate deep prop drilling by sharing global app state (Theme, Authenticated User, Language) via createContext, Context.Provider, and a typed/guarded useAuth() custom hook."

## Concept Walkthrough
- Context avoids prop drilling for cross-cutting concerns like Auth, Theme, and Locale.
- Wrap useContext() in a custom hook (e.g. useAuth) that throws if used outside its Provider.
- Every consumer re-renders when the Context value reference changes — memoize Provider values.
- For high-frequency complex client state, prefer Zustand or Redux Toolkit.

## Live Coding Walkthrough
### Program 1: ThemeContext + Provider + Custom Hook
```jsx
import { createContext, useContext, useState } from 'react';
const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  return <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>{children}</ThemeContext.Provider>;
}
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be inside ThemeProvider');
  return ctx;
};
```
- **Expected Output:** `Provides global dark mode state and toggle helper safely.`
- **Explanation:** Includes Provider boundary guard inside custom useTheme hook.

### Program 2: Consuming Context in Navbar
```jsx
function ThemeSwitch() {
  const { dark, toggle } = useTheme();
  return <button onClick={toggle}>{dark ? 'Dark' : 'Light'}</button>;
}
```
- **Expected Output:** `Reads and toggles theme from anywhere inside ThemeProvider.`
- **Explanation:** Zero prop drilling required.
