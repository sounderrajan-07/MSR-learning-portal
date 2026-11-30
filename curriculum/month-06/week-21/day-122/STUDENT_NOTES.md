# Day 122: Database Schema Design (5+ Entities) & API Contract

**Schedule:** Month 6 • Week 21 • Day 122 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Architect a normalized 5+ entity database schema with relationships, unique constraints, and indexes, alongside a complete REST API endpoint contract.

## 2. Key Takeaways
- Design at least 5 cohesive database entities with explicit foreign-key/ObjectId relationships.
- Add unique constraints and compound indexes for high-traffic queries.
- Publish an API contract before parallel frontend/backend coding starts.
- Plan seed data scripts early so every developer can test realistic records.

## 3. Hands-On Practice Programs
### Program 1: 5-Entity Relationship Map
```javascript
const entities = ['User', 'Project', 'Task', 'Comment', 'Notification'];
console.log('Capstone Entities:', entities.join(' -> '));
```
- **Expected Output:** `Capstone Entities: User -> Project -> Task -> Comment -> Notification`
- **Explanation:** Cohesive relational model for a SaaS Project Tracker.

### Program 2: API Endpoint Contract Entry
```javascript
const endpoint = { method: 'POST', path: '/api/v1/projects/:id/tasks', auth: 'Bearer JWT', status: 201 };
console.log(endpoint);
```
- **Expected Output:** `{ method: 'POST', path: '/api/v1/projects/:id/tasks', auth: 'Bearer JWT', status: 201 }`
- **Explanation:** Unambiguous contract for frontend and backend integration.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Capstone DB Schema & API Contract
- **5+ Entities:** எ.கா. `User`, `Workspace/Course`, `Item/Task`, `Comment/Review`, `ActivityLog/Notification`.
- **API Contract:** ஒவ்வொரு endpoint-க்கும் Method, Path, Auth Role, Request Body, மற்றும் Response Shape ஆவணப்படுத்தவும்.
