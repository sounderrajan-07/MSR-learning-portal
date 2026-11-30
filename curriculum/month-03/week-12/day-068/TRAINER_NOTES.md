# Trainer Notes — Day 68: Request Validation in Express (Zod / Express-Validator)

**Schedule:** Month 3 • Week 12 • Day 68 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Protect APIs from malformed payloads by building reusable Zod validation middleware for req.body, req.query, and req.params, returning clean 400 field errors.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Client-side validation is for UX; server-side validation is mandatory for security.
- Build one reusable validate(schema) middleware instead of repeating checks in every controller.
- Validate req.body, req.params, and req.query with Zod and strip unknown fields.
- Return structured 400 validation errors listing each invalid field.

## Live Demo Code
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
