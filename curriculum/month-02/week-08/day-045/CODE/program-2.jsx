const visible = useMemo(
  () => items.filter(i => i.title.toLowerCase().includes(query.toLowerCase())),
  [items, query]
);
