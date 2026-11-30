# Solutions — Day 53: Redux Toolkit createAsyncThunk & State Comparison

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
