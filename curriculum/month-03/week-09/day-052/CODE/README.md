# Day 52 Code Demos — Enterprise State with Redux Toolkit (Store, Slices, Reducers)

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
