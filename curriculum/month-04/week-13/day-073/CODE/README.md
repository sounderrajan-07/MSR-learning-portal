# Day 73 Code Demos — SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup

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
