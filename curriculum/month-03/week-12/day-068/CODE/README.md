# Day 68 Code Demos — Request Validation in Express (Zod / Express-Validator)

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
