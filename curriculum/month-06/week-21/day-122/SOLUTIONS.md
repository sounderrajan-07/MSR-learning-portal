# Solutions — Day 122: Database Schema Design (5+ Entities) & API Contract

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
