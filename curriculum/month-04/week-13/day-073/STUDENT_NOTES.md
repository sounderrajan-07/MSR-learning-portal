# Day 73: SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup

**Schedule:** Month 4 • Week 13 • Day 73 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Compare relational SQL databases (tables, rows, joins) vs document NoSQL databases (MongoDB collections, BSON documents), and configure cloud database connections via .env.

## 2. Key Takeaways
- SQL uses normalized tables and foreign keys; MongoDB stores flexible BSON documents in collections.
- Choose SQL/PostgreSQL for strict relational integrity; NoSQL for flexible nested documents.
- Store cloud DB URIs strictly in .env and whitelist deployment IPs/SSL properly.
- Never commit database credentials to Git.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. SQL vs NoSQL & Database Setup
- **SQL (PostgreSQL/MySQL):** Fixed schema, Tables + Rows + Foreign Keys, ACID transactions.
- **NoSQL (MongoDB):** Flexible JSON-like BSON Documents inside Collections — rapid iterationக்குச் சிறந்தது.
- **Cloud DB (Atlas / Neon):** Connection string-ஐ `.env` (`MONGO_URI` / `DATABASE_URL`) மூலம் பாதுகாப்பாக இணைக்க வேண்டும்.
