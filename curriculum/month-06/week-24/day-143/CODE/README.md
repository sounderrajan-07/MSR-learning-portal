# Day 143 Code Demos — Coding Challenge Practice & Live Debugging Drills

### Program 1: Two-Sum in O(n) with Map
```javascript
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9));
```
- **Expected Output:** `[0, 1]`
- **Explanation:** Classic O(n) time / O(n) space hash map solution.

### Program 2: Frequency Counter with Map
```javascript
function charFreq(str) {
  const freq = {};
  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;
  return freq;
}
console.log(charFreq('mern'));
```
- **Expected Output:** `{ m: 1, e: 1, r: 1, n: 1 }`
- **Explanation:** Foundation for anagram and duplicate problems.
