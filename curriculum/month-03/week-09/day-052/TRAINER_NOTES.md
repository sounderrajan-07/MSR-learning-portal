# Trainer Notes — Day 52: Enterprise State with Redux Toolkit (Store, Slices, Reducers)

**Schedule:** Month 3 • Week 9 • Day 52 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Architect predictable enterprise state using Redux Toolkit configureStore, createSlice (with built-in Immer immutability), useSelector, and useDispatch.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- configureStore() automatically sets up Redux DevTools and thunk middleware.
- createSlice() generates action creators and reducer functions together.
- Immer inside createSlice lets you write mutating syntax safely without mutating real state.
- Read state with useSelector() and trigger actions with useDispatch().

## Live Demo Code
### Program 1: Notification Slice with createSlice
```javascript
import { createSlice, configureStore } from '@reduxjs/toolkit';
const uiSlice = createSlice({
  name: 'ui',
  initialState: { unread: 0 },
  reducers: {
    increment: (state) => { state.unread += 1; },
    reset: (state) => { state.unread = 0; },
  },
});
export const { increment, reset } = uiSlice.actions;
export const store = configureStore({ reducer: { ui: uiSlice.reducer } });
```
- **Expected Output:** `Configured Redux store with increment and reset actions.`
- **Explanation:** Uses RTK createSlice + Immer + configureStore.

### Program 2: Dispatching from a Component
```jsx
// const unread = useSelector(s => s.ui.unread);
// const dispatch = useDispatch(); dispatch(increment());
```
- **Expected Output:** `Reads unread count and dispatches increment action.`
- **Explanation:** Standard React-Redux hook integration.
