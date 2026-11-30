# Day 53: Redux Toolkit createAsyncThunk & State Comparison

**Schedule:** Month 3 • Week 9 • Day 53 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Handle async API requests in Redux Toolkit with createAsyncThunk and extraReducers (pending, fulfilled, rejected), and compare Context vs Zustand vs Redux Toolkit.

## 2. Key Takeaways
- createAsyncThunk dispatches pending, fulfilled, and rejected actions automatically.
- Handle thunk lifecycle states inside slice extraReducers(builder => ...).
- Use rejectWithValue() to pass clean server error messages into rejected state.
- Choose Context for low-frequency globals, Zustand for lean apps, and RTK for large teams.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `createAsyncThunk` & State Management ஒப்பீடு
- **`createAsyncThunk`:** API call-இன் `pending`, `fulfilled`, `rejected` ஆகிய 3 lifecycle states-ஐ `extraReducers` மூலம் கையாள்கிறது.
- **எதைத் தேர்ந்தெடுப்பது?**
  - **Context API:** Auth / Theme போன்ற simple global values.
  - **Zustand:** Fast, lightweight client state (Cart, Modals).
  - **Redux Toolkit:** Large enterprise teams, strict DevTools time-travel debugging.
