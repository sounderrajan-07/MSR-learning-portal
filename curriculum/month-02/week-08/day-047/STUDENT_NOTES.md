# Day 47: React Context API for Theme & Auth State

**Schedule:** Month 2 • Week 8 • Day 47 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Eliminate deep prop drilling by sharing global app state (Theme, Authenticated User, Language) via createContext, Context.Provider, and a typed/guarded useAuth() custom hook.

## 2. Key Takeaways
- Context avoids prop drilling for cross-cutting concerns like Auth, Theme, and Locale.
- Wrap useContext() in a custom hook (e.g. useAuth) that throws if used outside its Provider.
- Every consumer re-renders when the Context value reference changes — memoize Provider values.
- For high-frequency complex client state, prefer Zustand or Redux Toolkit.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React Context API
- **Prop Drilling Problem:** 4–5 levels கீழே இருக்கும் component-க்கு props அனுப்புவது சிரமம். Context API மூலம் நேரடியாகப் பகிரலாம்.
- **3 Steps:** 1) `createContext()`, 2) `<AuthContext.Provider value={...}>`, 3) Custom hook `useAuth()` inside `useContext(AuthContext)`.
- **எப்போது பயன்படுத்துவது?** Theme (Dark/Light), Auth User, Language போன்ற குறைந்த அதிர்வெண் மாற்றங்களுக்கு (low-frequency updates) சிறந்தது.
