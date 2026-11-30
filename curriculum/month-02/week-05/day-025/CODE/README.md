# Day 25 Code Demos — ES6+ Destructuring, Spread/Rest & Template Literals

### Program 1: Immutable User Update with Spread & Destructuring
```javascript
const user = { name: 'Karthik', role: 'student', xp: 100 };
const updated = { ...user, xp: user.xp + 50 };
const { name, xp } = updated;
console.log(`${name} now has ${xp} XP`);
```
- **Expected Output:** `Karthik now has 150 XP`
- **Explanation:** Updates xp without mutating the original user object.

### Program 2: Rest Parameters Sum
```javascript
const sumAll = (...nums) => nums.reduce((acc, n) => acc + n, 0);
console.log(sumAll(10, 20, 30, 40));
```
- **Expected Output:** `100`
- **Explanation:** Uses rest parameters to accept any number of numeric arguments.
