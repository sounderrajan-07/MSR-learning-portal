# Trainer Notes — Day 51: Lightweight Global State with Zustand

**Schedule:** Month 3 • Week 9 • Day 51 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Manage global client state (cart, UI modals, user prefs) with minimal boilerplate using Zustand create(), atomic selectors, and persist middleware.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Zustand stores require no React <Provider> wrapper and minimal boilerplate.
- Select only the needed slice s => s.field to avoid unnecessary re-renders.
- Use persist middleware to sync Zustand state to localStorage effortlessly.
- Keep actions co-located inside the store via set((state) => ...).

## Live Demo Code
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
