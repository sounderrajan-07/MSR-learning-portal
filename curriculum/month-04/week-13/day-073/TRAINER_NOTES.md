# Trainer Notes — Day 73: SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup

**Schedule:** Month 4 • Week 13 • Day 73 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Compare relational SQL databases (tables, rows, joins) vs document NoSQL databases (MongoDB collections, BSON documents), and configure cloud database connections via .env.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- SQL uses normalized tables and foreign keys; MongoDB stores flexible BSON documents in collections.
- Choose SQL/PostgreSQL for strict relational integrity; NoSQL for flexible nested documents.
- Store cloud DB URIs strictly in .env and whitelist deployment IPs/SSL properly.
- Never commit database credentials to Git.

## Live Demo Code
### Program 1: Document vs Relational Modeling Comparison
```javascript
const mongoCourseDoc = { title: 'MERN Stack', tags: ['React', 'Node'], modules: [{ week: 1, title: 'HTML' }] };
console.log('Embedded modules:', mongoCourseDoc.modules.length);
```
- **Expected Output:** `Embedded modules: 1`
- **Explanation:** Shows nested document storage in NoSQL vs separate SQL join tables.

### Program 2: Safe DB URI Masking for Logs
```javascript
const maskUri = (uri) => uri.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:****@');
console.log(maskUri('postgresql://admin:secret123@host/db'));
```
- **Expected Output:** `postgresql://admin:****@host/db`
- **Explanation:** Prevents accidental password exposure in server boot logs.
