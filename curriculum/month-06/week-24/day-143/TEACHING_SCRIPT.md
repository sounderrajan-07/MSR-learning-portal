# Teaching Script — Day 143: Coding Challenge Practice & Live Debugging Drills

## Opening Hook (5 min)
"Today on Day 143, we master **Coding Challenge Practice & Live Debugging Drills** — Sharpen problem-solving under interview pressure: frequency maps (O(n)), two-pointer patterns, deduplication, and live debugging of broken React/Express snippets."

## Concept Walkthrough
- Use Set and Map for O(n) lookup/deduplication instead of nested O(n^2) loops.
- Think aloud: state brute-force first, then optimize time/space complexity.
- Test edge cases (empty array, single item, negative numbers) before declaring done.
- In live debugging, read the exact error message and inspect Network/Console first.

## Live Coding Walkthrough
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
