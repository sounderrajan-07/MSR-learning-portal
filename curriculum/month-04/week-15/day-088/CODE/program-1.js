const SORT_MAP = { newest: { createdAt: -1 }, price_asc: { price: 1 }, price_desc: { price: -1 } };
const getSort = (key) => SORT_MAP[key] || SORT_MAP.newest;
console.log(getSort('price_asc'), getSort('malicious'));
