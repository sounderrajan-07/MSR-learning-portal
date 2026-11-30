# Trainer Notes — Day 122: Database Schema Design (5+ Entities) & API Contract

**Schedule:** Month 6 • Week 21 • Day 122 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Architect a normalized 5+ entity database schema with relationships, unique constraints, and indexes, alongside a complete REST API endpoint contract.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Design at least 5 cohesive database entities with explicit foreign-key/ObjectId relationships.
- Add unique constraints and compound indexes for high-traffic queries.
- Publish an API contract before parallel frontend/backend coding starts.
- Plan seed data scripts early so every developer can test realistic records.

## Live Demo Code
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
