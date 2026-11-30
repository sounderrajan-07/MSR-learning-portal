# Day 41: Fetching Data in React + Loading/Error/Empty States

**Schedule:** Month 2 • Week 7 • Day 41 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Fetch REST API data cleanly inside useEffect with AbortController race-condition protection, and render Loading skeletons, Error retry banners, and Empty states.

## 2. Key Takeaways
- Track loading, error, and data states explicitly for every async fetch.
- Use AbortController in useEffect cleanup to cancel stale in-flight requests.
- Never declare the useEffect callback itself as async; define an async function inside it.
- Provide a Retry button in the error state for resilient UX.

## 3. Hands-On Practice Programs
### Program 1: AbortController Fetch Pattern
```jsx
useEffect(() => {
  const ctrl = new AbortController();
  (async () => {
    try {
      const res = await fetch('/api/v1/courses/catalog', { signal: ctrl.signal });
      const json = await res.json();
      setCourses(json.data || []);
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message);
    } finally { setLoading(false); }
  })();
  return () => ctrl.abort();
}, []);
```
- **Expected Output:** `Fetches catalog safely and aborts on unmount.`
- **Explanation:** Industry-standard React fetch pattern preventing stale-state warnings.

### Program 2: Guarding Loading & Error UI
```jsx
if (loading) return <p>Loading courses...</p>;
if (error) return <p role="alert">Error: {error}</p>;
if (!courses.length) return <p>No courses available.</p>;
```
- **Expected Output:** `Renders appropriate state before mapping data.`
- **Explanation:** Clean early returns for Loading, Error, and Empty states.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Data Fetching in React
- **State Trio:** `data`, `loading`, `error` ஆகிய 3 states-ஐயும் நிர்வகிக்க வேண்டும்.
- **Race Condition & `AbortController`:** பயனர் வேகமாகப் பக்கங்களை மாற்றினால் பழைய API response புதியதை overwrite செய்யாமல் தடுக்க `controller.abort()` பயன்படுகிறது.
- **UI Polish:** Loading spinner/skeleton, Retry button, மற்றும் Empty state காட்டுங்கள்.
