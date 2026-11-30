# Teaching Script — Day 62: RESTful API Principles, HTTP Methods & Postman Testing

## Opening Hook (5 min)
"Today on Day 62, we master **RESTful API Principles, HTTP Methods & Postman Testing** — Design clean resource-oriented REST endpoints using nouns (/api/v1/courses) and HTTP verbs (GET, POST, PUT/PATCH, DELETE), and test payloads & headers in Postman/Thunder Client."

## Concept Walkthrough
- Use plural resource nouns in URLs (/api/v1/notes) and HTTP verbs for actions.
- GET reads, POST creates (201), PATCH partially updates, DELETE removes (200/204).
- Return consistent JSON envelopes ({ success, message, data }).
- Test every happy path and error status (400, 404) in Postman or Thunder Client.

## Live Coding Walkthrough
### Program 1: Standard REST CRUD Route Table
```javascript
// GET    /api/v1/notes      -> List notes (200)
// POST   /api/v1/notes      -> Create note (201)
// GET    /api/v1/notes/:id  -> Single note (200 / 404)
// PATCH  /api/v1/notes/:id  -> Update note (200 / 404)
// DELETE /api/v1/notes/:id  -> Delete note (200 / 404)
console.log('REST CRUD pattern ready');
```
- **Expected Output:** `REST CRUD pattern ready`
- **Explanation:** Standard resource-oriented REST endpoint structure.

### Program 2: Consistent API Response Helper
```javascript
class ApiResponse {
  constructor(statusCode, data, message = 'Success') {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }
}
console.log(new ApiResponse(201, { id: 1 }, 'Created'));
```
- **Expected Output:** `{ success: true, statusCode: 201, message: "Created", data: { id: 1 } }`
- **Explanation:** Standardizes every backend JSON response.
