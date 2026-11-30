const [expenses, setExpenses] = useState(() => {
  try { return JSON.parse(localStorage.getItem('expenses') || '[]'); } catch { return []; }
});
useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}, [expenses]);
