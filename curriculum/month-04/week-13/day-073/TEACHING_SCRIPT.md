# Teaching Script — Day 73: SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup

## Opening Hook (5 min)
"Today on Day 73, we master **SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup** — Compare relational SQL databases (tables, rows, joins) vs document NoSQL databases (MongoDB collections, BSON documents), and configure cloud database connections via .env."

## Concept Walkthrough
- SQL uses normalized tables and foreign keys; MongoDB stores flexible BSON documents in collections.
- Choose SQL/PostgreSQL for strict relational integrity; NoSQL for flexible nested documents.
- Store cloud DB URIs strictly in .env and whitelist deployment IPs/SSL properly.
- Never commit database credentials to Git.

## Live Coding Walkthrough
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
