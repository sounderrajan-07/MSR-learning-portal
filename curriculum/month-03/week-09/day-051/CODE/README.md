# Day 51 Code Demos — Lightweight Global State with Zustand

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
