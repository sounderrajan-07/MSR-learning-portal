# Day 25: ES6+ Destructuring, Spread/Rest & Template Literals

**Schedule:** Month 2 • Week 5 • Day 25 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Write concise, expressive modern JavaScript using object/array destructuring, default values, spread (...) for immutable cloning, rest parameters, and multi-line template literals.

## 2. Key Takeaways
- Destructuring extracts properties or array items cleanly in a single statement.
- Use spread (...) for shallow immutable updates in React state and reducers.
- Rest parameters (...args) collect remaining arguments into a real Array.
- Template literals support multi-line strings and ${expression} interpolation.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. ES6+ Destructuring, Spread & Rest
- **Destructuring:** `const { name, role = 'student' } = user;` மற்றும் `const [first, second] = items;` மூலம் values-ஐ எளிதாகப் பிரிக்கலாம்.
- **Spread (`...`)**: Array/Object-ஐ mutate செய்யாமல் copy & merge செய்ய: `const updated = { ...user, xp: user.xp + 50 };`.
- **Rest (`...args`):** பல arguments-ஐ ஒரே array-ஆகப் பெற: `function sum(...nums) {}`.
