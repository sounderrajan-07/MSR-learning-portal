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
