# Trainer Notes — Day 41: Fetching Data in React + Loading/Error/Empty States

**Schedule:** Month 2 • Week 7 • Day 41 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Fetch REST API data cleanly inside useEffect with AbortController race-condition protection, and render Loading skeletons, Error retry banners, and Empty states.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Track loading, error, and data states explicitly for every async fetch.
- Use AbortController in useEffect cleanup to cancel stale in-flight requests.
- Never declare the useEffect callback itself as async; define an async function inside it.
- Provide a Retry button in the error state for resilient UX.

## Live Demo Code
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
