# Teaching Script — Day 53: Redux Toolkit createAsyncThunk & State Comparison

## Opening Hook (5 min)
"Today on Day 53, we master **Redux Toolkit createAsyncThunk & State Comparison** — Handle async API requests in Redux Toolkit with createAsyncThunk and extraReducers (pending, fulfilled, rejected), and compare Context vs Zustand vs Redux Toolkit."

## Concept Walkthrough
- createAsyncThunk dispatches pending, fulfilled, and rejected actions automatically.
- Handle thunk lifecycle states inside slice extraReducers(builder => ...).
- Use rejectWithValue() to pass clean server error messages into rejected state.
- Choose Context for low-frequency globals, Zustand for lean apps, and RTK for large teams.

## Live Coding Walkthrough
### Program 1: Async Thunk & extraReducers
```javascript
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
export const fetchCourses = createAsyncThunk('courses/fetch', async () => {
  const res = await fetch('/api/v1/courses/catalog');
  return (await res.json()).data;
});
```
- **Expected Output:** `Creates an async thunk dispatching pending/fulfilled/rejected.`
- **Explanation:** Standard RTK async data-fetching pattern.

### Program 2: Handling Pending & Fulfilled
```javascript
// extraReducers: (builder) => builder
//   .addCase(fetchCourses.pending, (s) => { s.status = 'loading'; })
//   .addCase(fetchCourses.fulfilled, (s, a) => { s.status = 'idle'; s.list = a.payload; })
```
- **Expected Output:** `Tracks loading status and stores fetched payload cleanly.`
- **Explanation:** Builder callback syntax in RTK extraReducers.
