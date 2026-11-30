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
