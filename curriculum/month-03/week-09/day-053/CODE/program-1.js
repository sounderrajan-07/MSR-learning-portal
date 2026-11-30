import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
export const fetchCourses = createAsyncThunk('courses/fetch', async () => {
  const res = await fetch('/api/v1/courses/catalog');
  return (await res.json()).data;
});
