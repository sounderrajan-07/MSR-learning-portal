# Day 52: Enterprise State with Redux Toolkit (Store, Slices, Reducers)

**Schedule:** Month 3 • Week 9 • Day 52 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Architect predictable enterprise state using Redux Toolkit configureStore, createSlice (with built-in Immer immutability), useSelector, and useDispatch.

## 2. Key Takeaways
- configureStore() automatically sets up Redux DevTools and thunk middleware.
- createSlice() generates action creators and reducer functions together.
- Immer inside createSlice lets you write mutating syntax safely without mutating real state.
- Read state with useSelector() and trigger actions with useDispatch().

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Redux Toolkit (RTK)
- **RTK ஏன்?** பழைய Redux-இல் இருந்த action types/switch boilerplate-ஐ நீக்கி `createSlice` மூலம் சுலபமாக்குகிறது.
- **Immer Built-in:** `createSlice` உள்ளே `state.items.push(item)` போல எழுதினாலும், பின்னணியில் Immer அதை immutable update-ஆக மாற்றும்!
- **Hooks:** `useSelector` (data படிக்க), `useDispatch` (action அனுப்ப).
