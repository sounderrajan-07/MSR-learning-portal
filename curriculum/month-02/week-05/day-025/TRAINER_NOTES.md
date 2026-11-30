# Trainer Notes — Day 25: ES6+ Destructuring, Spread/Rest & Template Literals

**Schedule:** Month 2 • Week 5 • Day 25 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Write concise, expressive modern JavaScript using object/array destructuring, default values, spread (...) for immutable cloning, rest parameters, and multi-line template literals.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Destructuring extracts properties or array items cleanly in a single statement.
- Use spread (...) for shallow immutable updates in React state and reducers.
- Rest parameters (...args) collect remaining arguments into a real Array.
- Template literals support multi-line strings and ${expression} interpolation.

## Live Demo Code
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
