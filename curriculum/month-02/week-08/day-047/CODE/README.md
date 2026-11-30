# Day 47 Code Demos — React Context API for Theme & Auth State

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
