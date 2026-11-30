# Teaching Script — Day 68: Request Validation in Express (Zod / Express-Validator)

## Opening Hook (5 min)
"Today on Day 68, we master **Request Validation in Express (Zod / Express-Validator)** — Protect APIs from malformed payloads by building reusable Zod validation middleware for req.body, req.query, and req.params, returning clean 400 field errors."

## Concept Walkthrough
- Client-side validation is for UX; server-side validation is mandatory for security.
- Build one reusable validate(schema) middleware instead of repeating checks in every controller.
- Validate req.body, req.params, and req.query with Zod and strip unknown fields.
- Return structured 400 validation errors listing each invalid field.

## Live Coding Walkthrough
### Program 1: Reusable Zod Express Middleware
```javascript
export const validateBody = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, errors: parsed.error.flatten().fieldErrors });
  }
  req.body = parsed.data;
  next();
};
```
- **Expected Output:** `Sanitizes req.body to validated schema fields or returns 400 fieldErrors.`
- **Explanation:** Drops unexpected extra properties automatically via Zod.

### Program 2: Applying validateBody to a Route
```javascript
// router.post('/courses', protect, validateBody(createCourseSchema), createCourse);
```
- **Expected Output:** `Controller only executes when req.body matches createCourseSchema.`
- **Explanation:** Declarative route-level validation.
