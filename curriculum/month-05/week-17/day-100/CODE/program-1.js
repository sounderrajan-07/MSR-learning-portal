import assert from 'node:assert/strict';
const calcPct = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 100));
assert.equal(calcPct(3, 12), 25);
assert.equal(calcPct(0, 0), 0);
console.log('Unit assertions passed!');
