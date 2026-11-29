# DATABASE DESIGN (Static Data & Future Schema Blueprint)

> **Course Stage Note:** In Month 1 Week 1, we have **not** yet learned Node.js or MongoDB (taught in Months 3–4). Therefore, this project has **no live database**. However, professional developers design their **data entities** upfront so the HTML form `name` attributes match future backend models!

## 1. Static Content Entities (Currently Hardcoded in HTML)
1. **Profile:** `fullName`, `headline`, `bio`, `avatarPath`, `email`, `githubUrl`.
2. **Project:** `title`, `summary`, `techStack[]`, `repoUrl`, `status`.
3. **RoadmapMilestone:** `month`, `focus`, `deliverable`.

## 2. Contact Inquiry Payload (Form → Future MongoDB Collection)
Every `name="..."` attribute in `pages/contact.html` maps directly to a future `ContactMessage` document:

| HTML Input `name` | Input Type | Validation Rules | Future MongoDB Field Type |
|---|---|---|---|
| `fullName` | `text` | `required`, `minlength="2"` | `String` (required, trimmed) |
| `email` | `email` | `required` | `String` (required, lowercase) |
| `inquiryType` | `select` | `required` | `String` (enum: freelance, job, collab) |
| `budget` | `radio` | `required` | `String` (enum: starter, standard, pro) |
| `message` | `textarea` | `required`, `minlength="15"` | `String` (required) |
