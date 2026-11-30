export const MONTH4_DAYS = {
  73: {
    title: 'SQL vs NoSQL, MongoDB Documents & MongoDB Atlas Setup',
    language: 'javascript',
    overview: 'Compare relational SQL databases (tables, rows, joins) vs document NoSQL databases (MongoDB collections, BSON documents), and configure cloud database connections via .env.',
    tamilNotesMarkdown: `### 1. SQL vs NoSQL & Database Setup
- **SQL (PostgreSQL/MySQL):** Fixed schema, Tables + Rows + Foreign Keys, ACID transactions.
- **NoSQL (MongoDB):** Flexible JSON-like BSON Documents inside Collections — rapid iterationக்குச் சிறந்தது.
- **Cloud DB (Atlas / Neon):** Connection string-ஐ \`.env\` (\`MONGO_URI\` / \`DATABASE_URL\`) மூலம் பாதுகாப்பாக இணைக்க வேண்டும்.`,
    keyTakeaways: [
      'SQL uses normalized tables and foreign keys; MongoDB stores flexible BSON documents in collections.',
      'Choose SQL/PostgreSQL for strict relational integrity; NoSQL for flexible nested documents.',
      'Store cloud DB URIs strictly in .env and whitelist deployment IPs/SSL properly.',
      'Never commit database credentials to Git.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Document vs Relational Modeling Comparison',
        language: 'javascript',
        code: `const mongoCourseDoc = { title: 'MERN Stack', tags: ['React', 'Node'], modules: [{ week: 1, title: 'HTML' }] };\nconsole.log('Embedded modules:', mongoCourseDoc.modules.length);`,
        expectedOutput: 'Embedded modules: 1',
        explanation: 'Shows nested document storage in NoSQL vs separate SQL join tables.',
      },
      {
        title: 'Program 2: Safe DB URI Masking for Logs',
        language: 'javascript',
        code: `const maskUri = (uri) => uri.replace(/:\\/\\/([^:]+):([^@]+)@/, '://$1:****@');\nconsole.log(maskUri('postgresql://admin:secret123@host/db'));`,
        expectedOutput: 'postgresql://admin:****@host/db',
        explanation: 'Prevents accidental password exposure in server boot logs.',
      },
    ],
    quiz: [
      { q: 'In MongoDB, what is the equivalent of a SQL table?', opts: ['Document', 'Collection', 'Field', 'Index'], a: 1 },
      { q: 'What binary JSON-like format does MongoDB store internally?', opts: ['CSV', 'BSON', 'XML', 'YAML'], a: 1 },
      { q: 'Which database type enforces strict table schemas and foreign keys by default?', opts: ['Relational SQL (e.g. PostgreSQL)', 'Document NoSQL', 'Key-Value', 'In-memory cache'], a: 0 },
      { q: 'Where should cloud database connection strings be stored?', opts: ['In React components', 'In .env / environment variables', 'In README.md', 'In index.html'], a: 1 },
      { q: 'What is a key advantage of document databases?', opts: ['Flexible nested document structures', 'No network needed', 'Replaces HTTP', 'Zero RAM usage'], a: 0 },
    ],
  },
  74: {
    title: 'Mongoose Connections, Schemas, Types & Validation',
    language: 'javascript',
    overview: 'Connect to MongoDB with Mongoose, define strict Schemas with types, required, unique, enum, min/max, default, and timestamps: true.',
    tamilNotesMarkdown: `### 1. Mongoose Schemas & Validation
- **Schema:** Document-இல் என்னென்ன fields இருக்க வேண்டும், அவற்றின் data types மற்றும் validation rules என்ன என்பதை வரையறுக்கும்.
- **Options:** \`required: true\`, \`unique: true\`, \`trim: true\`, \`enum: ['student', 'admin']\`, \`{ timestamps: true }\` (தானாக \`createdAt\`, \`updatedAt\` சேர்க்கும்).`,
    keyTakeaways: [
      'Mongoose Schemas enforce structure, defaults, and validation at the ODM layer.',
      'Always enable { timestamps: true } to track createdAt and updatedAt automatically.',
      'Use enum constraints for fixed status/role values.',
      'Await DB connection before starting the HTTP server.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: User Mongoose Schema Definition',
        language: 'javascript',
        code: `import mongoose from 'mongoose';\nconst userSchema = new mongoose.Schema({\n  name: { type: String, required: true, trim: true },\n  email: { type: String, required: true, unique: true, lowercase: true },\n  role: { type: String, enum: ['student', 'mentor', 'admin'], default: 'student' },\n}, { timestamps: true });\nconsole.log('Schema paths:', Object.keys(userSchema.paths));`,
        expectedOutput: 'Logs name, email, role, createdAt, updatedAt, _id, __v.',
        explanation: 'Production-grade schema with enum, trim, lowercase, and timestamps.',
      },
      {
        title: 'Program 2: Connection Helper with Error Handling',
        language: 'javascript',
        code: `async function connectMongo(uri) {\n  if (!uri) throw new Error('MONGO_URI missing');\n  await mongoose.connect(uri);\n}\nconsole.log(typeof connectMongo);`,
        expectedOutput: 'function',
        explanation: 'Guards missing URI before calling mongoose.connect.',
      },
    ],
    quiz: [
      { q: 'What does { timestamps: true } add to a Mongoose schema?', opts: ['expiresAt', 'createdAt and updatedAt', 'deletedAt', 'version'], a: 1 },
      { q: 'Which schema option restricts a string field to a fixed list of values?', opts: ['match', 'enum', 'allow', 'set'], a: 1 },
      { q: 'Which option removes leading/trailing whitespace on String fields?', opts: ['clean: true', 'trim: true', 'strip: true', 'lowercase: true'], a: 1 },
      { q: 'Does unique: true create a validator or a MongoDB unique index?', opts: ['A MongoDB unique index', 'A regex', 'A CSS rule', 'A cookie'], a: 0 },
      { q: 'What should happen if DB connection fails at server startup?', opts: ['Ignore silently', 'Log error and fail fast', 'Return 200 OK', 'Delete .env'], a: 1 },
    ],
  },
  75: {
    title: 'CRUD Operations with Mongoose Models',
    language: 'javascript',
    overview: 'Perform Create, Read, Update, and Delete queries using Model.create(), find(), findById(), findByIdAndUpdate({ new: true, runValidators: true }), findByIdAndDelete(), and .lean().',
    tamilNotesMarkdown: `### 1. Mongoose CRUD Operations
- **Create:** \`await Post.create(req.body)\`
- **Read:** \`await Post.find({ published: true }).sort('-createdAt').lean()\` (\`.lean()\` memory சேமித்து வேகம் கூட்டும்!).
- **Update:** \`await Post.findByIdAndUpdate(id, data, { new: true, runValidators: true })\` — \`new: true\` புதிய document-ஐத் தரும்; \`runValidators: true\` update-போதும் schema rules சரிபார்க்கும்!`,
    keyTakeaways: [
      'Pass { new: true, runValidators: true } to findByIdAndUpdate so updated docs are returned and validated.',
      'Use .lean() on read-only queries to get fast plain JS objects instead of heavy Mongoose documents.',
      'Check for null when findById / findByIdAndUpdate finds no matching record and throw 404.',
      'Validate ObjectId format before querying to return 400 instead of 500 CastError.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Update with new & runValidators',
        language: 'javascript',
        code: `// const updated = await Course.findByIdAndUpdate(\n//   req.params.id,\n//   { $set: { title: req.body.title } },\n//   { new: true, runValidators: true }\n// );\n// if (!updated) throw new ApiError(404, 'Course not found');\nconsole.log('Update options: { new: true, runValidators: true }');`,
        expectedOutput: 'Update options: { new: true, runValidators: true }',
        explanation: 'Ensures schema rules apply on PATCH/PUT updates.',
      },
      {
        title: 'Program 2: Fast Read Query with .lean()',
        language: 'javascript',
        code: `// const courses = await Course.find({ isPublished: true }).select('title slug price').sort('order').lean();`,
        expectedOutput: 'Returns lightweight plain JS objects projected to 3 fields.',
        explanation: 'Combines .select(), .sort(), and .lean() for optimal API latency.',
      },
    ],
    quiz: [
      { q: 'What does { new: true } do in findByIdAndUpdate?', opts: ['Creates a new collection', 'Returns the modified document rather than the original', 'Skips validation', 'Deletes old doc'], a: 1 },
      { q: 'Why pass runValidators: true on updates?', opts: ['Mongoose skips schema validators on update by default', 'Faster writes', 'Enables CORS', 'Adds timestamps'], a: 0 },
      { q: 'What does .lean() do on a read query?', opts: ['Returns plain JS objects without Mongoose hydration overhead', 'Compresses DB', 'Deletes nulls', 'Encrypts fields'], a: 0 },
      { q: 'What does findById(nonExistentId) return?', opts: ['Throws 404', 'null', '[]', 'false'], a: 1 },
      { q: 'Which method removes a document by ID and returns it?', opts: ['findByIdAndDelete', 'removeId', 'dropOne', 'erase'], a: 0 },
    ],
  },
  76: {
    title: 'Data Modeling: Embedding vs Referencing & populate()',
    language: 'javascript',
    overview: 'Choose between embedding subdocuments (1-to-few) vs ObjectId referencing (1-to-many / many-to-many) and resolve references cleanly with .populate().',
    tamilNotesMarkdown: `### 1. Embedding vs Referencing & \`populate()\`
- **Embedding:** சிறிய, பிரிக்க முடியாத data (எ.கா. User-இன் Address அல்லது Order items) — ஒரே query-இல் கிடைக்கும்.
- **Referencing (\`ObjectId\` + \`ref\`):** பல இடங்களில் பகிரப்படும் அல்லது எல்லையற்ற வளரும் data (எ.கா. Course -> 144 Lessons, Post -> 1000 Comments).
- **\`populate()\`:** \`await Post.find().populate('author', 'name avatar')\` மூலம் ID-க்குப் பதிலாக Author details-ஐப் பெறலாம்.`,
    keyTakeaways: [
      'Embed bounded subdocuments (1-to-few) that are always read together with the parent.',
      'Reference (ObjectId + ref) unbounded arrays (1-to-many) or shared entities to avoid 16MB doc limits.',
      'Always pass a field projection to .populate("author", "name email") so secrets like passwordHash are never joined.',
      'Avoid deeply nested multi-level populates on hot list endpoints.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Referencing Author in Post Schema',
        language: 'javascript',
        code: `import mongoose from 'mongoose';\nconst postSchema = new mongoose.Schema({\n  title: { type: String, required: true },\n  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },\n});\nconsole.log(postSchema.path('author').options.ref);`,
        expectedOutput: 'User',
        explanation: 'Links Post.author to the User model via ObjectId ref.',
      },
      {
        title: 'Program 2: Safe Field-Projected populate()',
        language: 'javascript',
        code: `// const posts = await Post.find().populate('author', 'name avatar').lean();`,
        expectedOutput: 'Joins only author.name and author.avatar without passwordHash.',
        explanation: 'Prevents leaking sensitive user fields during population.',
      },
    ],
    quiz: [
      { q: 'When should you prefer Referencing over Embedding?', opts: ['When child items can grow unbounded (thousands of comments)', 'For 2 address fields', 'When data is never queried', 'For booleans'], a: 0 },
      { q: 'Why pass a second argument to .populate("author", "name")?', opts: ['Selects only safe public fields like name', 'Sorts results', 'Limits to 1 doc', 'Enables write'], a: 0 },
      { q: 'What is the maximum BSON document size in MongoDB?', opts: ['1MB', '16MB', '100MB', '1GB'], a: 1 },
      { q: 'Which schema type stores a reference ID in Mongoose?', opts: ['Schema.Types.ObjectId', 'Schema.Types.Buffer', 'Schema.Types.Mixed', 'Schema.Types.Map'], a: 0 },
      { q: 'What is an advantage of Embedding subdocuments?', opts: ['Retrieved in a single atomic read without joins', 'Infinite doc size', 'No schema needed', 'Auto-deletes'], a: 0 },
    ],
  },
  77: {
    title: 'Indexes, Aggregation Pipeline Basics & Performance',
    language: 'javascript',
    overview: 'Accelerate queries with single and compound indexes, inspect query plans with explain(), and compute analytics using MongoDB Aggregation Pipeline ($match, $group, $sort, $project).',
    tamilNotesMarkdown: `### 1. Indexes & Aggregation Pipeline
- **Index ஏன்?** Index இல்லாவிட்டால் DB முழு collection-ஐயும் (COLLSCAN) தேடும்; Index இருந்தால் புத்தகத்தின் Index போல நேரடியாக (IXSCAN) விரைவில் எடுக்கும்!
- **Aggregation Pipeline:** \`$match\` (filter) -> \`$group\` (sum/count/avg) -> \`$sort\` -> \`$limit\`. முதலில் \`$match\` போடுவதே சிறந்தது!`,
    keyTakeaways: [
      'Indexes turn slow full-collection scans (COLLSCAN) into fast index scans (IXSCAN).',
      'Create compound indexes matching your most frequent filter + sort queries.',
      'In Aggregation Pipelines, place $match and $limit as early as possible to reduce pipeline volume.',
      'Avoid over-indexing write-heavy collections since every insert/update maintains indexes.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Compound Index Definition',
        language: 'javascript',
        code: `// lessonSchema.index({ course: 1, dayNumber: 1 }, { unique: true });\nconsole.log('Compound unique index on (course, dayNumber) ensures fast ordered lookups.');`,
        expectedOutput: 'Compound unique index on (course, dayNumber) ensures fast ordered lookups.',
        explanation: 'Prevents duplicate dayNumbers per course and speeds up syllabus queries.',
      },
      {
        title: 'Program 2: Revenue Analytics Aggregation Pipeline',
        language: 'javascript',
        code: `const pipeline = [\n  { $match: { status: 'paid' } },\n  { $group: { _id: '$course', revenue: { $sum: '$amount' }, count: { $sum: 1 } } },\n  { $sort: { revenue: -1 } },\n];\nconsole.log('Stages:', pipeline.length);`,
        expectedOutput: 'Stages: 3',
        explanation: 'Computes per-course revenue sorted highest first.',
      },
    ],
    quiz: [
      { q: 'What does COLLSCAN mean in MongoDB explain() output?', opts: ['Fast index scan', 'Slow full collection scan', 'Collection deleted', 'Connection closed'], a: 1 },
      { q: 'Which aggregation stage should usually come first to shrink data early?', opts: ['$sort', '$match', '$group', '$unwind'], a: 1 },
      { q: 'Which aggregation stage groups documents and computes $sum / $avg?', opts: ['$project', '$group', '$limit', '$lookup'], a: 1 },
      { q: 'What is the trade-off of adding too many indexes?', opts: ['Slows down writes (insert/update) and uses extra RAM/disk', 'Breaks GET queries', 'Deletes documents', 'Disables auth'], a: 0 },
      { q: 'What does { unique: true } on a compound index guarantee?', opts: ['Each combination of the indexed fields is unique', 'Strings are uppercase', 'Auto-populates refs', 'Runs cron'], a: 0 },
    ],
  },
  78: {
    title: 'Mini Project Lab: Blog API with Users, Posts & Comments',
    language: 'javascript',
    overview: 'Build P12: a database-backed Blog API featuring User, Post, and Comment models, ObjectId references, .populate(), pagination, and aggregation comment counts.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P12): Blog API (Users, Posts & Comments)
- **Models:** \`User\`, \`Post\` (author ref), \`Comment\` (post ref, author ref).
- **Queries:** \`GET /posts\` with pagination & \`populate('author', 'name')\`, \`POST /posts/:id/comments\`.`,
    keyTakeaways: [
      'Connect 3 related models (User, Post, Comment) using ObjectId references.',
      'Index Post.slug and Comment.post for fast post detail loading.',
      'Project only public author fields in .populate().',
      'Return paginated posts with total count metadata.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Blog Post + Comment Schema Pair',
        language: 'javascript',
        code: `// Post: { title, slug, content, author: ObjectId(User), tags: [String] }\n// Comment: { post: ObjectId(Post), author: ObjectId(User), text }\nconsole.log('Blog relational model ready');`,
        expectedOutput: 'Blog relational model ready',
        explanation: 'Avoids 16MB document bloat by storing comments in their own collection.',
      },
      {
        title: 'Program 2: Slug Generator Helper',
        language: 'javascript',
        code: `const toSlug = (t) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');\nconsole.log(toSlug('MERN Stack Blog API!'));`,
        expectedOutput: 'mern-stack-blog-api',
        explanation: 'Creates clean URL-friendly slugs for blog posts.',
      },
    ],
    quiz: [
      { q: 'Why store blog comments in a separate Comment collection rather than inside Post?', opts: ['Prevents Post document from hitting 16MB limit and enables comment pagination', 'MongoDB forbids arrays', 'Faster CSS', 'No schemas needed'], a: 0 },
      { q: 'Which field on Post should have a unique index for SEO URLs?', opts: ['body', 'slug', 'likes', 'createdAt'], a: 1 },
      { q: 'What should .populate("author", "name") exclude?', opts: ['name', 'passwordHash and refreshTokenHash', '_id', 'All strings'], a: 1 },
      { q: 'Which index speeds up loading all comments for a post?', opts: ['{ post: 1, createdAt: -1 }', '{ text: 1 }', '{ _id: -1 }', 'None'], a: 0 },
      { q: 'What status should POST /posts/:id/comments return?', opts: ['200', '201 Created', '404', '304'], a: 1 },
    ],
  },
  79: {
    title: 'Auth Concepts, Password Hashing with bcrypt',
    language: 'javascript',
    overview: 'Distinguish Authentication vs Authorization, understand why plain-text and fast hashes (MD5/SHA256) are unsafe for passwords, and hash/verify passwords with bcryptjs + salt rounds.',
    tamilNotesMarkdown: `### 1. Authentication & Password Hashing (\`bcrypt\`)
- **AuthN vs AuthZ:** Authentication = "நீங்கள் யார்?" (Login). Authorization = "உங்களுக்கு என்ன அனுமதி?" (Admin vs Student).
- **ஏன் \`bcrypt\`?** Plain password அல்லது fast MD5/SHA256-ஐ brute-force மூலம் உடைக்கலாம். \`bcrypt\` **Salt + Cost Factor (10–12 rounds)** சேர்த்து மெதுவாகவும் பாதுகாப்பாகவும் hash செய்யும்!`,
    keyTakeaways: [
      'Never store plain-text or reversible encrypted passwords; always hash with bcrypt or Argon2.',
      'bcrypt automatically generates a unique per-user random salt inside the hash.',
      'Use bcrypt.compare(plain, hash) to verify passwords in constant time.',
      'Return generic "Invalid email or password" on login failure so attackers cannot enumerate emails.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Hashing & Verifying Password with bcryptjs',
        language: 'javascript',
        code: `import bcrypt from 'bcryptjs';\nconst hash = await bcrypt.hash('Student@123', 10);\nconst ok = await bcrypt.compare('Student@123', hash);\nconsole.log('Verified:', ok, 'Prefix:', hash.slice(0, 4));`,
        expectedOutput: 'Verified: true Prefix: $2b$ (or $2a$)',
        explanation: 'Demonstrates salted bcrypt hashing and verification.',
      },
      {
        title: 'Program 2: Generic Auth Failure Guard',
        language: 'javascript',
        code: `const AUTH_FAIL_MSG = 'Invalid email or password';\nconsole.log(AUTH_FAIL_MSG);`,
        expectedOutput: 'Invalid email or password',
        explanation: 'Prevents email enumeration by returning identical errors for wrong email or wrong password.',
      },
    ],
    quiz: [
      { q: 'Why are MD5 and SHA-256 bad choices for password storage?', opts: ['Too fast for brute-force cracking and lack built-in work factor', 'Too slow', 'Not supported in Node', 'Produce strings'], a: 0 },
      { q: 'What does a salt prevent?', opts: ['SQL injection', 'Rainbow table attacks and identical hashes for same passwords', 'XSS', 'CORS errors'], a: 1 },
      { q: 'Which function checks a plain login password against a stored bcrypt hash?', opts: ['bcrypt.hash()', 'bcrypt.compare()', 'bcrypt.decrypt()', 'bcrypt.decode()'], a: 1 },
      { q: 'Why return "Invalid email or password" instead of "Email not found"?', opts: ['Prevents attackers from discovering registered user emails', 'Shorter string', 'Required by HTTP', 'Faster DB'], a: 0 },
      { q: 'What is Authentication?', opts: ['Verifying a user’s identity', 'Checking admin permissions', 'Compressing JSON', 'Styling buttons'], a: 0 },
    ],
  },
  80: {
    title: 'JSON Web Tokens (JWT): Signing, Verifying & Refresh Flow',
    language: 'javascript',
    overview: 'Understand JWT structure (Header.Payload.Signature), stateless verification with jsonwebtoken, short-lived Access Tokens (15m) paired with Refresh Tokens (7d), and token rotation.',
    tamilNotesMarkdown: `### 1. JSON Web Tokens (JWT)
- **JWT Structure:** \`Header.Payload.Signature\` (Base64 encoded + HMAC SHA256 signature). **கவனம்:** Payload encrypted அல்ல — எனவே password/secret-ஐ payload-இல் வைக்கக் கூடாது!
- **Access vs Refresh Token:** Access Token (15m, short-lived) + Refresh Token (7d, DB-இல் hashed ஆகச் சேமித்து rotation செய்வது மிகப் பாதுகாப்பானது).`,
    keyTakeaways: [
      'JWT payloads are Base64URL-encoded (readable by anyone), NOT encrypted — never put secrets in claims.',
      'Sign short-lived Access Tokens (15m) and store hashed Refresh Tokens (7d) for revocation.',
      'Verify tokens with jwt.verify(token, secret) which checks both signature and exp.',
      'Use separate secrets for JWT_ACCESS_SECRET and JWT_REFRESH_SECRET.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Signing & Verifying a JWT',
        language: 'javascript',
        code: `import jwt from 'jsonwebtoken';\nconst secret = 'demo_secret_key_32_characters_long';\nconst token = jwt.sign({ sub: 'user_1', role: 'student' }, secret, { expiresIn: '15m' });\nconst decoded = jwt.verify(token, secret);\nconsole.log(decoded.sub, decoded.role);`,
        expectedOutput: 'user_1 student',
        explanation: 'Signs a 15-minute JWT and verifies signature + expiration.',
      },
      {
        title: 'Program 2: Token Parts Inspection',
        language: 'javascript',
        code: `// A JWT always has 3 dot-separated parts: header.payload.signature\nconsole.log('Parts:', 'a.b.c'.split('.').length);`,
        expectedOutput: 'Parts: 3',
        explanation: 'Illustrates the 3-segment JWT format.',
      },
    ],
    quiz: [
      { q: 'Are JWT payloads encrypted by default?', opts: ['Yes, AES-256', 'No, only Base64URL encoded and signed', 'Only in HTTPS', 'Only for admins'], a: 1 },
      { q: 'What are the 3 parts of a JWT?', opts: ['User, Pass, Role', 'Header, Payload, Signature', 'Key, Value, Salt', 'Method, URL, Body'], a: 1 },
      { q: 'Why keep Access Token expiry short (e.g. 15m)?', opts: ['Limits damage window if an access token is leaked', 'Required by Express', 'Smaller string', 'Faster CSS'], a: 0 },
      { q: 'Which function checks both JWT signature and expiration?', opts: ['jwt.decode()', 'jwt.verify()', 'jwt.sign()', 'jwt.parse()'], a: 1 },
      { q: 'Why store a hash of the Refresh Token in the database?', opts: ['Allows revoking sessions on logout or breach', 'Required by browser', 'Makes token shorter', 'Avoids CORS'], a: 0 },
    ],
  },
  81: {
    title: 'Protected Routes Middleware & httpOnly Cookies vs Headers',
    language: 'javascript',
    overview: 'Build protect() middleware to verify Bearer tokens or httpOnly cookies, load fresh user status from DB, and compare Authorization headers vs httpOnly SameSite cookies.',
    tamilNotesMarkdown: `### 1. Protected Routes & \`httpOnly\` Cookies
- **\`protect\` Middleware:** \`Authorization: Bearer <token>\` அல்லது \`req.cookies.accessToken\` எடுத்து \`jwt.verify()\` செய்து, DB-இல் user active-ஆ உள்ளாரா எனச் சரிபார்த்து \`req.user\`-இல் வைக்கும்.
- **\`httpOnly\` Cookie:** JS (\`document.cookie\`) மூலம் படிக்க முடியாது — எனவே XSS தாக்குதலிலிருந்து பாதுகாப்பானது!`,
    keyTakeaways: [
      'protect() middleware extracts JWT from Authorization Bearer header or httpOnly cookie.',
      'Always re-check user existence and status (active vs suspended) in DB on protected requests.',
      'httpOnly + Secure + SameSite cookies protect tokens from XSS JavaScript theft.',
      'Return 401 Unauthorized when token is missing, expired, or invalid.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Extracting Bearer Token Safely',
        language: 'javascript',
        code: `function extractToken(req) {\n  const auth = req.headers?.authorization || '';\n  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();\n  return req.cookies?.accessToken || null;\n}\nconsole.log(extractToken({ headers: { authorization: 'Bearer abc123' } }));`,
        expectedOutput: 'abc123',
        explanation: 'Supports both Bearer headers and httpOnly cookies.',
      },
      {
        title: 'Program 2: Secure Cookie Options',
        language: 'javascript',
        code: `const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * 86400 * 1000 };\nconsole.log('httpOnly:', cookieOpts.httpOnly);`,
        expectedOutput: 'httpOnly: true',
        explanation: 'Production cookie flags defending against XSS and CSRF.',
      },
    ],
    quiz: [
      { q: 'What does httpOnly: true on a cookie prevent?', opts: ['HTTPS requests', 'Client-side JavaScript (document.cookie) from reading the token', 'Server reading req.cookies', 'CORS'], a: 1 },
      { q: 'What status code should protect() return if no token is provided?', opts: ['200', '400', '401 Unauthorized', '404'], a: 2 },
      { q: 'Why verify the user in DB inside protect() instead of trusting JWT claims alone?', opts: ['Detects suspended/deleted users or invalidated sessions immediately', 'Required by JSON', 'Makes JWT shorter', 'Avoids bcrypt'], a: 0 },
      { q: 'What prefix precedes a JWT in the Authorization header?', opts: ['Token ', 'Bearer ', 'JWT ', 'Basic '], a: 1 },
      { q: 'Which cookie flag helps defend against CSRF?', opts: ['sameSite: "lax" or "strict"', 'maxAge', 'domain', 'path'], a: 0 },
    ],
  },
  82: {
    title: 'Role-Based Access Control (RBAC) & Ownership Checks',
    language: 'javascript',
    overview: 'Enforce Role-Based Access Control (requireRole("admin", "mentor")) and resource-level ownership/enrollment checks (requireEnrollment) to prevent IDOR vulnerabilities.',
    tamilNotesMarkdown: `### 1. RBAC & IDOR Protection
- **RBAC:** \`requireRole('admin')\` — Student token கொண்டு \`/api/v1/admin/users\` அழைத்தால் \`403 Forbidden\` வரும்!
- **Ownership / Enrollment Check (IDOR Defense):** வெறும் login போதாது! User A தன் token-ஐ வைத்து User B-இன் order அல்லது enroll ஆகாத course-ஐப் பார்க்க முடியாமல் \`resource.student === req.user.id\` சரிபார்க்க வேண்டும்.`,
    keyTakeaways: [
      'Authentication (401) verifies identity; Authorization/RBAC (403) verifies permissions.',
      'Always verify resource ownership or enrollment to prevent Insecure Direct Object Reference (IDOR).',
      'Never accept role or userId from req.body during public signup — force role: "student" server-side.',
      'Combine protect + requireRole / requireEnrollment cleanly on Express routes.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Ownership / Admin Check Helper',
        language: 'javascript',
        code: `function canAccessResource(user, resourceOwnerId) {\n  return user.role === 'admin' || String(user._id) === String(resourceOwnerId);\n}\nconsole.log(canAccessResource({ _id: 'u1', role: 'student' }, 'u2'));`,
        expectedOutput: 'false',
        explanation: 'Blocks Student u1 from accessing Student u2 private resource (IDOR defense).',
      },
      {
        title: 'Program 2: Route-Level RBAC Chain',
        language: 'javascript',
        code: `// router.post('/admin/courses', protect, requireRole('admin'), createCourse);`,
        expectedOutput: 'Chains authentication (protect) then authorization (requireRole).',
        explanation: 'Standard RBAC middleware ordering.',
      },
    ],
    quiz: [
      { q: 'What HTTP status code should RBAC return when a logged-in student hits an admin route?', opts: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '500'], a: 1 },
      { q: 'What is an IDOR vulnerability?', opts: ['Accessing another user’s record just by changing the :id in the URL', 'Slow SQL query', 'Missing CSS', 'Expired SSL'], a: 0 },
      { q: 'Why force role: "student" on public registration instead of reading req.body.role?', opts: ['Prevents privilege escalation where a user signs up as admin', 'Shorter code', 'Required by bcrypt', 'Faster JSON'], a: 0 },
      { q: 'In what order must protect and requireRole run?', opts: ['requireRole then protect', 'protect then requireRole', 'Either order', 'Only requireRole'], a: 1 },
      { q: 'How do you compare MongoDB/Prisma IDs safely?', opts: ['a === b object ref', 'String(a) === String(b)', 'a > b', 'a + b'], a: 1 },
    ],
  },
  83: {
    title: 'API Security: Rate Limiting, NoSQL Injection & XSS Defense',
    language: 'javascript',
    overview: 'Harden Express APIs against brute-force attacks with express-rate-limit, sanitize query operators against NoSQL injection ($gt/$ne), and prevent XSS with output encoding and CSP headers.',
    tamilNotesMarkdown: `### 1. API Security Hardening
- **Rate Limiting:** \`express-rate-limit\` மூலம் login endpoint-க்கு 15 நிமிடத்தில் 30 attempts என வரம்பு வையுங்கள் (Brute-force defense).
- **NoSQL Injection Defense:** \`{ "email": { "$ne": null } }\` போன்ற object injection வராமல் Zod string validation + input sanitization பயன்படுத்துங்கள்.
- **XSS Defense:** React JSX auto-escapes text; untrusted HTML-ஐ \`innerHTML\` / \`dangerouslySetInnerHTML\`-இல் போடாதீர்கள்.`,
    keyTakeaways: [
      'Apply stricter rate limits on /auth/login, /auth/register, and /auth/forgot-password.',
      'Validate input types strictly (e.g. Zod z.string()) to block NoSQL $gt/$ne object injection.',
      'Use helmet() Content-Security-Policy and avoid dangerouslySetInnerHTML with untrusted text.',
      'Limit JSON body size (express.json({ limit: "2mb" })) to mitigate payload DoS attacks.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Auth Rate Limiter Config',
        language: 'javascript',
        code: `import rateLimit from 'express-rate-limit';\nexport const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true });\nconsole.log(typeof authLimiter);`,
        expectedOutput: 'function',
        explanation: 'Throttles brute-force login/OTP attempts.',
      },
      {
        title: 'Program 2: Stripping Mongo $ Operators',
        language: 'javascript',
        code: `function sanitizeObj(obj) {\n  if (!obj || typeof obj !== 'object') return obj;\n  return Object.fromEntries(Object.entries(obj).filter(([k]) => !k.startsWith('$') && !k.includes('.')));\n}\nconsole.log(sanitizeObj({ email: 'a@b.com', $ne: 1 }));`,
        expectedOutput: "{ email: 'a@b.com' }",
        explanation: 'Removes dangerous $ operators from user payloads.',
      },
    ],
    quiz: [
      { q: 'What attack does express-rate-limit on /api/v1/auth/login defend against?', opts: ['CSS injection', 'Brute-force password guessing & credential stuffing', 'SQL joins', '404 errors'], a: 1 },
      { q: 'How does Zod z.string() help prevent NoSQL $gt injection?', opts: ['Rejects objects like { $gt: "" } where a string is expected', 'Encrypts DB', 'Disables JSON', 'Adds indexes'], a: 0 },
      { q: 'Why set express.json({ limit: "2mb" })?', opts: ['Prevents huge payload denial-of-service (DoS) memory spikes', 'Required by CORS', 'Speeds up React', 'Enables cookies'], a: 0 },
      { q: 'Does React JSX escape {userInput} by default?', opts: ['Yes', 'No', 'Only in production', 'Only for numbers'], a: 0 },
      { q: 'Which attack injects malicious scripts into a page viewed by other users?', opts: ['CSRF', 'XSS (Cross-Site Scripting)', 'DDoS', 'BGP hijack'], a: 1 },
    ],
  },
  84: {
    title: 'Mini Project Lab: Production Auth & RBAC System',
    language: 'javascript',
    overview: 'Build P13: a complete production Auth & RBAC backend + Postman suite supporting Register, Login, Refresh Token rotation, Logout, Forgot/Reset Password, and Admin-only user management.',
    tamilNotesMarkdown: `### 1. Mini Project Lab (P13): Production Auth & RBAC
- **Full Auth Lifecycle:** Register (bcrypt) -> Login (Access 15m + Refresh 7d + failed-attempt lock) -> \`/auth/refresh\` -> \`/auth/me\` -> Logout -> Admin User Approve/Suspend.`,
    keyTakeaways: [
      'Integrates bcrypt, JWT access/refresh tokens, protect(), requireRole(), and rate limiting.',
      'Implement account lockout after N consecutive failed login attempts.',
      'Invalidate stored refreshTokenHash on logout.',
      'Verify 401 (no token), 403 (wrong role), and 200 (authorized) in Postman.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Refresh Token Rotation Flow',
        language: 'javascript',
        code: `// 1. Verify refresh token -> 2. Compare hash with DB user.refreshTokenHash\n// 3. Issue new accessToken + new refreshToken -> 4. Save new hash in DB\nconsole.log('Refresh rotation prevents stolen token reuse');`,
        expectedOutput: 'Refresh rotation prevents stolen token reuse',
        explanation: 'Core pattern for secure long-lived sessions.',
      },
      {
        title: 'Program 2: Lockout Check Helper',
        language: 'javascript',
        code: `const isLocked = (user) => Boolean(user.lockUntil && new Date(user.lockUntil) > new Date());\nconsole.log(isLocked({ lockUntil: new Date(Date.now() + 60000) }));`,
        expectedOutput: 'true',
        explanation: 'Checks temporary brute-force account lock.',
      },
    ],
    quiz: [
      { q: 'What happens on logout in a refresh-token auth system?', opts: ['Clear refreshTokenHash in DB and clear cookies', 'Delete user account', 'Drop database', 'Nothing'], a: 0 },
      { q: 'Why hash reset-password tokens before saving to DB?', opts: ['Even if DB is leaked, attackers cannot use raw reset tokens', 'Shorter string', 'Required by Nodemailer', 'Faster CSS'], a: 0 },
      { q: 'What status code indicates an account is temporarily locked after failed logins?', opts: ['200', '404', '423 Locked (or 429)', '301'], a: 2 },
      { q: 'Which role can approve pending student registrations?', opts: ['guest', 'admin', 'anonymous', 'student'], a: 1 },
      { q: 'What does /api/v1/auth/me return?', opts: ['All users', 'Currently authenticated user profile', 'Server .env', 'Database password'], a: 1 },
    ],
  },
  85: {
    title: 'Full-Stack Auth Flow: React Login/Register + Protected Routes',
    language: 'jsx',
    overview: 'Connect React AuthContext to Express /auth endpoints, persist session state cleanly on reload via /auth/me, and build <ProtectedRoute allowedRoles={["student"]} /> guards.',
    tamilNotesMarkdown: `### 1. Full-Stack Auth in React
- **Session Boot:** App load ஆகும்போது \`/api/v1/auth/me\` அழைத்து user logged in-ஆ எனச் சரிபார்க்கவும் (\`loading\` முடியும் வரை redirect செய்யக்கூடாது!).
- **\`<ProtectedRoute />\`:** Login இல்லையென்றால் \`<Navigate to="/login" replace />\`; role பொருந்தாவிட்டால் \`/unauthorized\` அல்லது home-க்கு அனுப்பவும்.`,
    keyTakeaways: [
      'Wait for initial authLoading check (/auth/me) before redirecting inside ProtectedRoute.',
      'Pass allowedRoles prop to ProtectedRoute to enforce student vs admin UI boundaries.',
      'Remember frontend route guards are for UX; backend protect/requireRole enforces real security.',
      'Redirect users back to their intended location after login.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: ProtectedRoute Component',
        language: 'jsx',
        code: `import { Navigate } from 'react-router-dom';\nexport function ProtectedRoute({ user, loading, allowedRoles, children }) {\n  if (loading) return <div>Checking session...</div>;\n  if (!user) return <Navigate to="/login" replace />;\n  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;\n  return children;\n}`,
        expectedOutput: 'Guards routes cleanly without flashing /login during initial session check.',
        explanation: 'Handles loading, unauthenticated, and unauthorized role states.',
      },
      {
        title: 'Program 2: Role-Based Post-Login Redirect',
        language: 'javascript',
        code: `const getHomeByRole = (role) => (role === 'admin' ? '/admin/dashboard' : '/student/dashboard');\nconsole.log(getHomeByRole('admin'), getHomeByRole('student'));`,
        expectedOutput: '/admin/dashboard /student/dashboard',
        explanation: 'Routes users straight to their role dashboard after sign-in.',
      },
    ],
    quiz: [
      { q: 'Why must ProtectedRoute wait while authLoading is true?', opts: ['Prevents redirecting an already-logged-in user to /login before /auth/me resolves', 'Makes CSS load', 'Required by Vite', 'Clears localStorage'], a: 0 },
      { q: 'Does <ProtectedRoute> alone secure admin data?', opts: ['Yes', 'No, backend API middleware must also enforce auth & role checks', 'Only in Chrome', 'Only with Tailwind'], a: 1 },
      { q: 'Why pass replace to <Navigate to="/login" replace />?', opts: ['Avoids trapping user in a Back-button redirect loop', 'Reloads page', 'Deletes cookies', 'Changes theme'], a: 0 },
      { q: 'Which endpoint restores user session on page refresh?', opts: ['POST /auth/register', 'GET /api/v1/auth/me', 'DELETE /auth/logout', 'GET /health'], a: 1 },
      { q: 'Where should admin users be redirected after login?', opts: ['/admin/dashboard', '/404', '/register', '/public'], a: 0 },
    ],
  },
  86: {
    title: 'Axios Interceptors, Token Refresh & Global Auth State',
    language: 'javascript',
    overview: 'Implement automatic silent JWT refresh in Axios response interceptors when a 401 occurs, preventing concurrent duplicate refresh calls with a shared refreshPromise.',
    tamilNotesMarkdown: `### 1. Axios Interceptors & Silent Token Refresh
- **401 Auto-Refresh:** Access Token 15 நிமிடத்தில் expire ஆனதும் API \`401\` தரும். Axios Response Interceptor தானாக \`POST /auth/refresh\` அழைத்து, புதிய token பெற்று, நின்ற request-ஐ மீண்டும் (retry) இயக்கும்!
- **\`_retry\` Flag:** Infinite loop ஆகாமல் தடுக்க \`originalRequest._retry = true\` அவசியம்.`,
    keyTakeaways: [
      'Axios response interceptors catch 401 errors globally to refresh expired Access Tokens.',
      'Mark retried requests with _retry = true so a failing refresh never loops infinitely.',
      'Share one in-flight refreshPromise when multiple parallel requests hit 401 simultaneously.',
      'If refresh itself fails, clear auth state and redirect cleanly to /login.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Single-Flight Silent Refresh Interceptor',
        language: 'javascript',
        code: `let refreshPromise = null;\n// On 401 & !original._retry:\n// original._retry = true;\n// refreshPromise = refreshPromise || api.post('/auth/refresh').finally(() => { refreshPromise = null; });\n// await refreshPromise; return api(original);`,
        expectedOutput: 'Queues parallel 401 requests behind a single /auth/refresh call.',
        explanation: 'Prevents race conditions when 3 dashboard APIs expire simultaneously.',
      },
      {
        title: 'Program 2: Auth Error Extractor',
        language: 'javascript',
        code: `const getErrMsg = (err) => err?.response?.data?.message || err?.message || 'Request failed';\nconsole.log(getErrMsg({ response: { data: { message: 'Token expired' } } }));`,
        expectedOutput: 'Token expired',
        explanation: 'Normalizes Axios error messages for toast notifications.',
      },
    ],
    quiz: [
      { q: 'Why set originalRequest._retry = true in a 401 interceptor?', opts: ['Prevents an infinite retry loop if refresh also fails', 'Speeds up upload', 'Adds CORS', 'Clears cache'], a: 0 },
      { q: 'What happens if 4 parallel API calls get 401 at the same time without a shared refreshPromise?', opts: ['4 concurrent /refresh calls can invalidate rotated tokens', 'Works faster', 'Nothing', 'Fixes 404'], a: 0 },
      { q: 'When should the user be logged out and sent to /login?', opts: ['On any 404', 'When /auth/refresh fails with 401', 'On 201', 'On network success'], a: 1 },
      { q: 'Which Axios interceptor type handles 401 responses?', opts: ['Request interceptor', 'Response error interceptor', 'URL interceptor', 'Header parser'], a: 1 },
      { q: 'Should /auth/login itself trigger silent token refresh on 401?', opts: ['Yes', 'No, wrong password 401 should show login error directly', 'Always', 'Only for admin'], a: 1 },
    ],
  },
  87: {
    title: 'File Uploads with Multer & Cloud Storage Concepts',
    language: 'javascript',
    overview: 'Accept multipart/form-data uploads in Express with Multer (diskStorage / memoryStorage), enforce file size and MIME/extension limits, and handle serverless /tmp or cloud object storage (S3/Cloudinary).',
    tamilNotesMarkdown: `### 1. File Uploads with Multer & Cloud Storage
- **Multipart Form:** React-இல் \`new FormData()\` அனுப்ப வேண்டும்; Express-இல் \`upload.single('file')\` (\`multer\`) அதைப் பிடிக்கும்.
- **பாதுகாப்பு:** Allowed extensions (\`.pdf\`, \`.png\`, \`.jpg\`), max fileSize (எ.கா. 15MB), safe filenames.
- **Serverless Note:** Vercel போன்ற read-only serverless-இல் local disk permanent அல்ல — Production-இல் **Cloudinary / AWS S3** பயன்படுத்த வேண்டும்.`,
    keyTakeaways: [
      'Use FormData on the frontend and Multer middleware on the Express backend for file uploads.',
      'Always restrict fileFilter (allowed extensions/MIME types) and limits.fileSize.',
      'Sanitize uploaded filenames to prevent path traversal (../) attacks.',
      'Use Cloudinary or S3 for persistent production file storage instead of local serverless disk.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Filename Sanitizer',
        language: 'javascript',
        code: `const safeFilename = (name) => \`\${Date.now()}_\${name.replace(/[^a-zA-Z0-9._-]/g, '_')}\`;\nconsole.log(safeFilename('../../my resume (final).pdf'));`,
        expectedOutput: 'Timestamped sanitized filename with no path traversal characters.',
        explanation: 'Prevents directory traversal and spaces in uploaded filenames.',
      },
      {
        title: 'Program 2: Frontend FormData Upload Helper',
        language: 'javascript',
        code: `const fd = new FormData();\nfd.append('title', 'Assignment 1');\n// fd.append('file', fileInput.files[0]);\nconsole.log('FormData keys:', [...fd.keys()]);`,
        expectedOutput: "FormData keys: ['title']",
        explanation: 'Prepares multipart payload without manually setting boundary headers.',
      },
    ],
    quiz: [
      { q: 'Which Express middleware parses multipart/form-data file uploads?', opts: ['cors', 'multer', 'helmet', 'cookie-parser'], a: 1 },
      { q: 'Why sanitize req.file.originalname before saving to disk?', opts: ['Prevents path traversal (../) and special character bugs', 'Compresses PNG', 'Required by React', 'Adds auth'], a: 0 },
      { q: 'Why should production Vercel apps store uploads in S3/Cloudinary rather than local disk?', opts: ['Serverless filesystems are ephemeral and read-only outside /tmp', 'S3 is free always', 'Browsers require S3', 'Multer forbids disk'], a: 0 },
      { q: 'Should you manually set Content-Type: multipart/form-data with Axios FormData?', opts: ['No, let browser/Axios set it with the boundary automatically', 'Yes, without boundary', 'Set text/plain', 'Set application/json'], a: 0 },
      { q: 'Which Multer option caps upload size (e.g. 5MB)?', opts: ['maxBytes', 'limits: { fileSize: 5 * 1024 * 1024 }', 'sizeCap', 'filterSize'], a: 1 },
    ],
  },
  88: {
    title: 'Search, Multi-Filter, Sorting & Server-Side Pagination',
    language: 'javascript',
    overview: 'Build scalable catalog APIs supporting keyword search, multi-criteria filtering (category, price range), dynamic sort allowlists, and paginated metadata synced with React URLSearchParams.',
    tamilNotesMarkdown: `### 1. Search, Multi-Filter, Sorting & Pagination
- **URL Search Params:** React-இல் \`useSearchParams()\` பயன்படுத்தினால் filter/page state URL-இல் சேமிக்கப்படும் (share/refresh செய்தாலும் மாறாது!).
- **Sort Allowlist:** User அனுப்பும் \`?sort=price\` மதிப்பை allowlist-உடன் சரிபார்த்தே DB-இல் போட வேண்டும்.`,
    keyTakeaways: [
      'Sync React filter, search, and page state with URLSearchParams for shareable URLs.',
      'Validate sort fields against an explicit allowlist on the backend.',
      'Run countDocuments(filter) and find(filter) concurrently with Promise.all().',
      'Debounce search input on the frontend before updating query params.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Safe Sort Allowlist Mapper',
        language: 'javascript',
        code: `const SORT_MAP = { newest: { createdAt: -1 }, price_asc: { price: 1 }, price_desc: { price: -1 } };\nconst getSort = (key) => SORT_MAP[key] || SORT_MAP.newest;\nconsole.log(getSort('price_asc'), getSort('malicious'));`,
        expectedOutput: '{ price: 1 } { createdAt: -1 }',
        explanation: 'Prevents arbitrary field injection in sort queries.',
      },
      {
        title: 'Program 2: Concurrent Data + Count Query',
        language: 'javascript',
        code: `// const [items, total] = await Promise.all([\n//   Product.find(filter).sort(sort).skip(skip).limit(limit).lean(),\n//   Product.countDocuments(filter),\n// ]);`,
        expectedOutput: 'Fetches page items and total count in one parallel round-trip.',
        explanation: 'Halves database latency for paginated endpoints.',
      },
    ],
    quiz: [
      { q: 'Why sync catalog filters with React Router useSearchParams()?', opts: ['Users can bookmark, share, and refresh filtered results', 'Required by Express', 'Encrypts URL', 'Faster CSS'], a: 0 },
      { q: 'Why use a SORT_MAP allowlist instead of passing req.query.sort directly to DB?', opts: ['Prevents sorting on unindexed or private fields', 'Shorter JSON', 'Fixes 404', 'Required by Vite'], a: 0 },
      { q: 'What should happen to page number when a user changes the search query?', opts: ['Stay on page 5', 'Reset back to page 1', 'Go to last page', 'Become 0'], a: 1 },
      { q: 'How do you fetch paginated items and total count faster?', opts: ['Promise.all([find, countDocuments])', 'Two sequential awaits', 'setTimeout', 'localStorage'], a: 0 },
      { q: 'What is totalPages when total = 25 and limit = 10?', opts: ['2', '2.5', '3 (Math.ceil)', '25'], a: 2 },
    ],
  },
  89: {
    title: 'Email Notifications (Nodemailer) & Payment Gateway Concepts',
    language: 'javascript',
    overview: 'Send transactional emails (welcome, password reset, receipt) via Nodemailer SMTP, and understand secure server-side Payment Gateway order creation + webhook signature verification.',
    tamilNotesMarkdown: `### 1. Nodemailer & Payment Gateway Concepts
- **Nodemailer:** SMTP credentials (\`SMTP_HOST\`, \`SMTP_USER\`, \`SMTP_PASS\`) \`.env\`-இல் வைத்து welcome/OTP/invoice emails அனுப்பலாம்.
- **Payment Security Rule:** பொருளின் விலையை **ஒருபோதும் frontend-லிருந்து நம்பக்கூடாது**! Backend DB-இலிருந்தே விலையை எடுத்து Razorpay/Stripe order உருவாக்கி, **Webhook/HMAC signature** சரிபார்த்த பிறகே order status = \`paid\` ஆக்க வேண்டும்!`,
    keyTakeaways: [
      'Always compute order totals server-side from database product prices — never trust client prices.',
      'Verify payment gateway webhook/HMAC signatures before marking orders as paid.',
      'Keep SMTP and payment secret keys strictly in server .env variables.',
      'Support a clean mock/fallback email log mode in local development.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Server-Side Order Total Calculator',
        language: 'javascript',
        code: `function computeOrderTotal(dbProducts, cartItems) {\n  return cartItems.reduce((sum, item) => {\n    const prod = dbProducts.find(p => p.id === item.productId);\n    if (!prod) throw new Error('Invalid product');\n    return sum + prod.price * Math.max(1, item.qty);\n  }, 0);\n}\nconsole.log(computeOrderTotal([{ id: '1', price: 500 }], [{ productId: '1', qty: 2 }]));`,
        expectedOutput: '1000',
        explanation: 'Never trusts client-submitted prices during checkout.',
      },
      {
        title: 'Program 2: HMAC Signature Verification Concept',
        language: 'javascript',
        code: `import crypto from 'node:crypto';\nconst sign = (payload, secret) => crypto.createHmac('sha256', secret).update(payload).digest('hex');\nconsole.log('Sig length:', sign('order_1|pay_1', 'secret').length);`,
        expectedOutput: 'Sig length: 64',
        explanation: 'Demonstrates SHA-256 HMAC verification used by Razorpay/Stripe webhooks.',
      },
    ],
    quiz: [
      { q: 'Where must final checkout prices be calculated before creating a payment order?', opts: ['In React state', 'In localStorage', 'On the backend server from DB prices', 'In URL query'], a: 2 },
      { q: 'How do payment gateways prove a webhook request genuinely came from them?', opts: ['User-Agent header', 'Cryptographic HMAC signature verification', 'Cookie', 'IP city'], a: 1 },
      { q: 'Which Node library sends SMTP transactional emails?', opts: ['multer', 'nodemailer', 'helmet', 'zod'], a: 1 },
      { q: 'Why verify payment signature before granting course access?', opts: ['Prevents forged client "success" calls without real payment', 'Faster CSS', 'Smaller JSON', 'Required by Vite'], a: 0 },
      { q: 'Where should SMTP_PASS and RAZORPAY_KEY_SECRET live?', opts: ['client/src/', 'Server .env only', 'README.md', 'index.html'], a: 1 },
    ],
  },
  90: {
    title: 'E-Commerce Sprint 1: DB Schema, Auth & Product Catalog API',
    language: 'javascript',
    overview: 'Kick off P14 (Full MERN E-Commerce): design User, Product, Cart, and Order schemas, wire JWT Auth + Admin RBAC, and implement paginated Product Catalog CRUD endpoints.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 1 (P14): Schema, Auth & Catalog API
- **Entities:** \`User\`, \`Product\` (title, slug, price, stock, category, images), \`Cart\`, \`Order\`.
- **Sprint 1 Goal:** Auth API + Product Catalog API (\`GET /products\` with search/category/sort/pagination + Admin \`POST/PATCH/DELETE\`).`,
    keyTakeaways: [
      'Design normalized Product, Cart, and Order models before writing UI.',
      'Protect Admin product creation/editing routes with protect + requireRole("admin").',
      'Seed realistic sample products so frontend sprints can test immediately.',
      'Verify catalog pagination and filtering in Postman.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: E-Commerce Product Stock Guard',
        language: 'javascript',
        code: `function assertStock(product, requestedQty) {\n  if (product.stock < requestedQty) throw new Error(\`Only \${product.stock} left for \${product.title}\`);\n  return true;\n}\nconsole.log(assertStock({ title: 'Keyboard', stock: 5 }, 2));`,
        expectedOutput: 'true',
        explanation: 'Validates inventory availability before checkout.',
      },
      {
        title: 'Program 2: Product Filter Builder',
        language: 'javascript',
        code: `function buildProductFilter({ category, maxPrice }) {\n  const f = {};\n  if (category) f.category = category;\n  if (maxPrice) f.price = { lte: Number(maxPrice) };\n  return f;\n}\nconsole.log(buildProductFilter({ category: 'Electronics', maxPrice: '2000' }));`,
        expectedOutput: "{ category: 'Electronics', price: { lte: 2000 } }",
        explanation: 'Builds clean query filters from URL params.',
      },
    ],
    quiz: [
      { q: 'Which middleware protects POST /api/v1/products?', opts: ['cors only', 'protect + requireRole("admin")', 'morgan only', 'none'], a: 1 },
      { q: 'Why store a numeric stock field on Product?', opts: ['Prevents overselling out-of-stock items', 'For CSS layout', 'For JWT', 'For sorting'], a: 0 },
      { q: 'What should GET /api/v1/products return?', opts: ['All 100,000 rows unpaginated', 'Paginated items + total/totalPages metadata', 'Admin passwords', 'HTML'], a: 1 },
      { q: 'Why seed sample products in Sprint 1?', opts: ['Allows immediate testing of filters, cart, and UI', 'Required by Node', 'Replaces DB', 'Avoids Git'], a: 0 },
      { q: 'Which field makes product URLs SEO-friendly (/products/mechanical-keyboard)?', opts: ['_id', 'slug', 'stock', 'createdAt'], a: 1 },
    ],
  },
  91: {
    title: 'E-Commerce Sprint 2: Cart, Checkout & Order Management API',
    language: 'javascript',
    overview: 'Build server-side Cart endpoints, atomic stock checks, server-calculated Order creation with price snapshots, and user Order History + Admin order status transitions.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 2: Cart & Order API
- **Price Snapshot:** Order உருவாக்கும்போது Product-இன் தற்போதைய விலையை Order item-இல் copy செய்து சேமிக்க வேண்டும் (பின்னர் விலை மாறினாலும் பழைய invoice மாறக்கூடாது!).
- **Order Status Flow:** \`pending\` -> \`paid\` -> \`shipped\` -> \`delivered\`.`,
    keyTakeaways: [
      'Snapshot item title and unitPrice inside Order items at purchase time.',
      'Recompute totals server-side and verify stock before confirming an Order.',
      'Clear the user cart only after the Order record is saved successfully.',
      'Enforce valid order status transitions on Admin PATCH /orders/:id/status.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Order Line-Item Snapshot Builder',
        language: 'javascript',
        code: `const toOrderItem = (product, qty) => ({\n  productId: product.id,\n  title: product.title,\n  unitPrice: product.price,\n  qty,\n  lineTotal: product.price * qty,\n});\nconsole.log(toOrderItem({ id: 'p1', title: 'Mouse', price: 799 }, 2));`,
        expectedOutput: "{ productId: 'p1', title: 'Mouse', unitPrice: 799, qty: 2, lineTotal: 1598 }",
        explanation: 'Snapshots price at purchase time so future catalog edits never alter past orders.',
      },
      {
        title: 'Program 2: Order Status Transition Guard',
        language: 'javascript',
        code: `const NEXT_STATUS = { pending: ['paid', 'cancelled'], paid: ['shipped'], shipped: ['delivered'] };\nconsole.log('Can ship paid order:', NEXT_STATUS.paid.includes('shipped'));`,
        expectedOutput: 'Can ship paid order: true',
        explanation: 'Prevents invalid backward order state transitions.',
      },
    ],
    quiz: [
      { q: 'Why snapshot product price inside each Order item?', opts: ['So future price changes do not corrupt historical order totals', 'Faster CSS', 'Required by JWT', 'Saves 1 byte'], a: 0 },
      { q: 'When should the user cart be cleared during checkout?', opts: ['Before stock check', 'After Order creation succeeds', 'On login', 'Never'], a: 1 },
      { q: 'Who can view GET /api/v1/orders/:id?', opts: ['Anyone', 'Only the order owner or an admin', 'Any logged-in student', 'Search engines'], a: 1 },
      { q: 'What happens if requested qty exceeds product.stock?', opts: ['Proceed with negative stock', 'Reject with 400 Bad Request', 'Set qty to 0', 'Delete product'], a: 1 },
      { q: 'Who should be allowed to mark an order as "shipped"?', opts: ['Any customer', 'Admin only', 'Unauthenticated user', 'Vite'], a: 1 },
    ],
  },
  92: {
    title: 'E-Commerce Sprint 3: Storefront UI, Product Filters & Cart',
    language: 'jsx',
    overview: 'Build the React Storefront UI: responsive Product Grid, URL-synced Category/Price filters, Product Detail page, and Slide-over Cart Drawer.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 3: Storefront UI & Cart Drawer
- **Storefront:** Responsive Tailwind product cards, Category pills, Search input (debounced), Sort dropdown.
- **Cart Drawer:** Add to Cart feedback toast, Quantity \`+/-\`, Subtotal & Proceed to Checkout button.`,
    keyTakeaways: [
      'Keep filter/search/page state in URLSearchParams for shareable storefront links.',
      'Show instant visual feedback (toast + cart badge count) when adding items.',
      'Disable "Add to Cart" clearly when product.stock === 0.',
      'Use responsive Grid (1 col mobile -> 3-4 cols desktop) for product cards.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Storefront ProductCard Component',
        language: 'jsx',
        code: `export function ProductCard({ product, onAdd }) {\n  const outOfStock = product.stock === 0;\n  return (\n    <div className="border rounded-xl p-4 flex flex-col justify-between">\n      <div><h3 className="font-bold">{product.title}</h3><p>Rs.{product.price}</p></div>\n      <button disabled={outOfStock} onClick={() => onAdd(product)}>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</button>\n    </div>\n  );\n}`,
        expectedOutput: 'Renders product card with stock-aware Add to Cart button.',
        explanation: 'Clean storefront card component.',
      },
      {
        title: 'Program 2: Cart Badge Count Selector',
        language: 'javascript',
        code: `const totalItems = (cart) => cart.reduce((s, i) => s + i.qty, 0);\nconsole.log(totalItems([{ qty: 2 }, { qty: 3 }]));`,
        expectedOutput: '5',
        explanation: 'Computes navbar cart badge count accurately.',
      },
    ],
    quiz: [
      { q: 'What should the Add to Cart button show when product.stock === 0?', opts: ['Add anyway', 'Disabled "Out of Stock" state', 'Delete card', '404'], a: 1 },
      { q: 'How is navbar cart badge count computed?', opts: ['Sum of item.qty across cart items', 'Array length only', 'Hardcoded 1', 'Product stock'], a: 0 },
      { q: 'Which layout displays product cards cleanly across mobile and desktop?', opts: ['grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', 'table', 'float: left', 'position: fixed'], a: 0 },
      { q: 'Why debounce storefront search inputs?', opts: ['Avoids firing API requests on every single keystroke', 'Improves font', 'Clears cart', 'Prevents login'], a: 0 },
      { q: 'Where should cart drawer state be accessible?', opts: ['Only on Home', 'Globally via Context or Zustand', 'In .env', 'In CSS'], a: 1 },
    ],
  },
  93: {
    title: 'E-Commerce Sprint 4: Checkout Flow & Order History',
    language: 'jsx',
    overview: 'Build the authenticated Checkout page (shipping validation with RHF + Zod, order summary, payment confirmation) and Student Order History + Printable Receipt view.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 4: Checkout & Order History
- **Checkout Flow:** Protected route -> Shipping address (RHF + Zod) -> Order Review -> \`POST /api/v1/orders\` -> Clear Cart -> Order Confirmation page.
- **Order History:** \`/orders\` பக்கத்தில் முந்தைய orders, status badges (\`paid\`, \`shipped\`, \`delivered\`), மற்றும் items பட்டியல்.`,
    keyTakeaways: [
      'Require authentication before entering /checkout (redirect to /login with return path).',
      'Guard /checkout against empty carts by redirecting back to /products.',
      'Display clear order confirmation ID and status after checkout succeeds.',
      'Render chronological Order History with status pills for customers.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Empty Cart Checkout Guard',
        language: 'jsx',
        code: `// if (cartItems.length === 0) return <Navigate to="/products" replace />;`,
        expectedOutput: 'Prevents submitting empty checkout orders.',
        explanation: 'Clean declarative guard on CheckoutPage.',
      },
      {
        title: 'Program 2: Order Status Pill Map',
        language: 'javascript',
        code: `const ORDER_COLORS = { pending: 'amber', paid: 'blue', shipped: 'indigo', delivered: 'emerald', cancelled: 'rose' };\nconsole.log(ORDER_COLORS.delivered);`,
        expectedOutput: 'emerald',
        explanation: 'Maps order status to semantic badge colors.',
      },
    ],
    quiz: [
      { q: 'What should happen if an unauthenticated user clicks "Proceed to Checkout"?', opts: ['Show blank page', 'Redirect to /login and return to /checkout after sign-in', 'Allow anonymous payment', 'Clear cart'], a: 1 },
      { q: 'What should happen if a user visits /checkout with an empty cart?', opts: ['Submit empty order', 'Redirect to /products or show empty-cart message', 'Crash', 'Log user out'], a: 1 },
      { q: 'When should frontend cart state be cleared?', opts: ['Before clicking Pay', 'After POST /orders succeeds', 'On form error', 'On page load'], a: 1 },
      { q: 'What should Order History display per order?', opts: ['Order ID, date, status badge, items, total', 'Other users’ orders', 'JWT secret', 'DB URI'], a: 0 },
      { q: 'Which library validates shipping address fields cleanly in React?', opts: ['React Hook Form + Zod', 'Morgan', 'Helmet', 'Multer'], a: 0 },
    ],
  },
  94: {
    title: 'E-Commerce Sprint 5: Admin Dashboard (Products & Orders)',
    language: 'jsx',
    overview: 'Build the Admin E-Commerce Dashboard: KPI revenue cards, Product Create/Edit/Delete modal, Stock indicator, and Order Status management table.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 5: Admin Dashboard
- **Admin Features:** Total Revenue / Orders / Low-Stock KPIs, Add/Edit/Delete Product form, Order Status dropdown (\`paid\` -> \`shipped\` -> \`delivered\`).`,
    keyTakeaways: [
      'Protect all /admin/* frontend routes and /api/v1/admin/* endpoints by role === "admin".',
      'Provide instant optimistic or refetched table updates after creating/updating products.',
      'Highlight low-stock products (e.g. stock <= 5) for quick inventory replenishment.',
      'Confirm destructive product deletes before calling DELETE.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Low-Stock Inventory Filter',
        language: 'javascript',
        code: `const lowStock = (products) => products.filter(p => p.stock <= 5);\nconsole.log(lowStock([{ title: 'A', stock: 2 }, { title: 'B', stock: 20 }]));`,
        expectedOutput: "[{ title: 'A', stock: 2 }]",
        explanation: 'Powers Admin low-stock alert widget.',
      },
      {
        title: 'Program 2: Admin Order Status Updater',
        language: 'javascript',
        code: `// await api.patch(\`/admin/orders/\${orderId}/status\`, { status: newStatus });`,
        expectedOutput: 'Updates order fulfillment status on backend.',
        explanation: 'Connects Admin table dropdown to RBAC-protected endpoint.',
      },
    ],
    quiz: [
      { q: 'Who should access the Admin Products & Orders dashboard?', opts: ['All logged-in users', 'Users with role === "admin" only', 'Guests', 'First registered user'], a: 1 },
      { q: 'Why add a confirmation dialog before deleting a product?', opts: ['Prevents accidental destructive deletions', 'Required by HTTP', 'Speeds up DB', 'Fixes CSS'], a: 0 },
      { q: 'What threshold helps Admins spot low-stock items early?', opts: ['stock <= 5', 'stock > 100', 'price < 10', 'slug === ""'], a: 0 },
      { q: 'What should happen after Admin updates an order status?', opts: ['Update UI list / refetch orders and show success toast', 'Log admin out', 'Clear products', 'Reload browser'], a: 0 },
      { q: 'Which HTTP method best fits updating only order.status?', opts: ['GET', 'POST', 'PATCH', 'HEAD'], a: 2 },
    ],
  },
  95: {
    title: 'E-Commerce Sprint 6: QA, Bug Fixing & Responsive Polish',
    language: 'javascript',
    overview: 'Audit the E-Commerce app end-to-end: test 375px/768px/1280px viewports, verify error/empty/loading states, check console/network for 4xx/5xx errors, and fix edge-case bugs.',
    tamilNotesMarkdown: `### 1. E-Commerce Sprint 6: QA & Polish
- **QA Checklist:** Mobile (375px) horizontal scroll check, Empty search state, Invalid login message, Out-of-stock guard, Zero console errors, Network tab 200/201 verification.`,
    keyTakeaways: [
      'Test full user journeys (Browse -> Filter -> Add -> Login -> Checkout -> Order History -> Admin).',
      'Verify zero horizontal overflow across 375px, 768px, and 1280px screens.',
      'Check Chrome DevTools Console and Network tabs for uncaught errors or 500s.',
      'Verify direct URL reloads on /products, /checkout, and /admin work via SPA fallback.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: End-to-End QA Smoke Script',
        language: 'javascript',
        code: `const qaChecklist = ['Health 200', 'Catalog Filter', 'Cart Qty +/-', 'Auth Guard', 'Checkout Order', 'Mobile 375px'];\nconsole.log('QA Checks:', qaChecklist.length);`,
        expectedOutput: 'QA Checks: 6',
        explanation: 'Structured release checklist before Month 4 demo.',
      },
      {
        title: 'Program 2: Safe Error Boundary Fallback UI',
        language: 'jsx',
        code: `// Wrap App in a React ErrorBoundary so unexpected render errors show a friendly Reload button instead of a blank white screen.`,
        expectedOutput: 'Graceful fallback UI on unexpected runtime errors.',
        explanation: 'Essential production React resilience pattern.',
      },
    ],
    quiz: [
      { q: 'What viewport widths should responsive QA always verify?', opts: ['1280px only', '375px (mobile), 768px (tablet), 1280px (desktop)', '5000px', '100px'], a: 1 },
      { q: 'What does a React Error Boundary catch?', opts: ['CSS typos', 'Unhandled JavaScript errors during rendering in child components', 'Network 404s', 'SQL syntax'], a: 1 },
      { q: 'Why test direct browser refresh on nested routes like /admin/orders?', opts: ['Verifies SPA rewrite rules return index.html instead of 404', 'Clears localStorage', 'Tests bcrypt', 'Minifies JS'], a: 0 },
      { q: 'Where do you inspect failed API calls during QA?', opts: ['DevTools Network & Console tabs', 'HTML head', 'README.md', 'package.json'], a: 0 },
      { q: 'What should every empty list (e.g. 0 orders) display?', opts: ['Blank white space', 'Helpful Empty State with CTA', '500 error', 'Alert'], a: 1 },
    ],
  },
  96: {
    title: 'Month 4 Major Demo & E-Commerce Deployment Review',
    language: 'javascript',
    overview: 'Deploy P14 Full MERN E-Commerce to Vercel + Cloud DB, verify production environment variables, run live smoke tests, and present the Month 4 architecture walkthrough.',
    tamilNotesMarkdown: `### 1. Month 4 Demo & Deployment Review
- **Deployment Checklist:** Production DB connected & seeded, \`JWT_ACCESS_SECRET\` & \`DATABASE_URL\` set in Vercel, CORS origin whitelisted, live login/catalog/checkout verified.`,
    keyTakeaways: [
      'Verify all production environment variables (DATABASE_URL, JWT secrets, CLIENT_URL) are set.',
      'Run post-deploy smoke tests against /api/v1/health, /login, and /products.',
      'Be ready to explain DB schema, JWT auth flow, and server-side checkout security in interviews.',
      'Tag a clean release commit on GitHub with a clear README.',
    ],
    practicePrograms: [
      {
        title: 'Program 1: Post-Deploy Smoke Check',
        language: 'javascript',
        code: `async function smokeCheck(baseUrl) {\n  const res = await fetch(\`\${baseUrl}/api/v1/health\`);\n  console.log('Health:', res.status, res.ok);\n}\nconsole.log(typeof smokeCheck);`,
        expectedOutput: 'function',
        explanation: 'Automates live deployment health verification.',
      },
      {
        title: 'Program 2: Architecture Summary Log',
        language: 'javascript',
        code: `console.log('MERN E-Commerce: React+Vite -> Express REST+JWT -> Cloud PostgreSQL/MongoDB');`,
        expectedOutput: 'MERN E-Commerce: React+Vite -> Express REST+JWT -> Cloud PostgreSQL/MongoDB',
        explanation: 'Full-stack data flow summary.',
      },
    ],
    quiz: [
      { q: 'What is the very first endpoint to check after deploying an Express API?', opts: ['/api/v1/health', '/favicon.ico', '/admin/delete', '/robots.txt'], a: 0 },
      { q: 'Why must production deployments use HTTPS?', opts: ['Encrypts JWTs, cookies, and credentials in transit', 'Makes CSS colorful', 'Required for HTML5', 'Adds RAM'], a: 0 },
      { q: 'What happens if DATABASE_URL is missing in Vercel Environment Variables?', opts: ['API fails with 500 on DB connection', 'Auto-creates SQLite', 'Runs in CSS', 'Ignores auth'], a: 0 },
      { q: 'What should a project README include before sharing with recruiters?', opts: ['Live demo link, features, tech stack, env setup, and screenshots', 'Your .env secrets', 'node_modules', 'Raw logs'], a: 0 },
      { q: 'Which HTTP status confirms a healthy deployed API?', opts: ['200 OK', '404', '500', '502'], a: 0 },
    ],
  },
};
