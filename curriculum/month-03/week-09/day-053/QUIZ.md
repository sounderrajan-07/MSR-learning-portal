# Quiz — Day 53: Redux Toolkit createAsyncThunk & State Comparison

**Q1.** Which three action lifecycle states does createAsyncThunk dispatch?
   A) init, run, end
   B) pending, fulfilled, rejected
   C) start, pause, stop
   D) get, post, put

**Q2.** Where are createAsyncThunk actions handled inside a slice?
   A) reducers
   B) extraReducers
   C) middleware
   D) selectors

**Q3.** How do you return a custom error payload from a thunk?
   A) return null
   B) thunkAPI.rejectWithValue(err)
   C) console.error
   D) throw 404

**Q4.** Which tool is lightest for a small-to-medium React app cart?
   A) Zustand
   B) jQuery
   C) GraphQL
   D) Webpack

**Q5.** Why does Redux Toolkit include Redux DevTools support?
   A) Time-travel action inspection
   B) Auto CSS styling
   C) Database backup
   D) Image resizing

---
## Answer Key
- **Q1:** B (pending, fulfilled, rejected)
- **Q2:** B (extraReducers)
- **Q3:** B (thunkAPI.rejectWithValue(err))
- **Q4:** A (Zustand)
- **Q5:** A (Time-travel action inspection)
