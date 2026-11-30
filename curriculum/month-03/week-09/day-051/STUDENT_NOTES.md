# Day 51: Lightweight Global State with Zustand

**Schedule:** Month 3 • Week 9 • Day 51 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Manage global client state (cart, UI modals, user prefs) with minimal boilerplate using Zustand create(), atomic selectors, and persist middleware.

## 2. Key Takeaways
- Zustand stores require no React <Provider> wrapper and minimal boilerplate.
- Select only the needed slice s => s.field to avoid unnecessary re-renders.
- Use persist middleware to sync Zustand state to localStorage effortlessly.
- Keep actions co-located inside the store via set((state) => ...).

## 3. Hands-On Practice Programs
### Program 1: Zustand Cart Store
```javascript
import { create } from 'zustand';
export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  clear: () => set({ items: [] }),
}));
```
- **Expected Output:** `Creates a reactive global cart store with addItem and clear actions.`
- **Explanation:** Clean single-file Zustand store.

### Program 2: Atomic Selector Usage
```jsx
const itemCount = useCartStore((state) => state.items.length);
```
- **Expected Output:** `Subscribes component only to items.length changes.`
- **Explanation:** Prevents re-renders when unrelated store fields update.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Zustand Global State
- **Provider தேவையில்லை:** Context API போல `<Provider>` wrap செய்ய வேண்டியதில்லை; `create((set) => ({ ... }))` மூலம் store உருவாக்கி எங்கிருந்தும் பயன்படுத்தலாம்.
- **Selector Optimization:** `const count = useCartStore(s => s.items.length);` — தேவையான slice மாறும்போது மட்டுமே component re-render ஆகும்.
