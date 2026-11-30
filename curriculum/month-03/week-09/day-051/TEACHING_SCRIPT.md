# Teaching Script — Day 51: Lightweight Global State with Zustand

## Opening Hook (5 min)
"Today on Day 51, we master **Lightweight Global State with Zustand** — Manage global client state (cart, UI modals, user prefs) with minimal boilerplate using Zustand create(), atomic selectors, and persist middleware."

## Concept Walkthrough
- Zustand stores require no React <Provider> wrapper and minimal boilerplate.
- Select only the needed slice s => s.field to avoid unnecessary re-renders.
- Use persist middleware to sync Zustand state to localStorage effortlessly.
- Keep actions co-located inside the store via set((state) => ...).

## Live Coding Walkthrough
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
