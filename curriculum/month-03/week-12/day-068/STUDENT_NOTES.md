# Day 68: Request Validation in Express (Zod / Express-Validator)

**Schedule:** Month 3 • Week 12 • Day 68 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Protect APIs from malformed payloads by building reusable Zod validation middleware for req.body, req.query, and req.params, returning clean 400 field errors.

## 2. Key Takeaways
- Client-side validation is for UX; server-side validation is mandatory for security.
- Build one reusable validate(schema) middleware instead of repeating checks in every controller.
- Validate req.body, req.params, and req.query with Zod and strip unknown fields.
- Return structured 400 validation errors listing each invalid field.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Express Request Validation with Zod
- **Never Trust Client Input:** Frontend validation-ஐ bypass செய்து Postman/curl மூலம் தவறான data வரலாம். எனவே Backend-இல் கட்டாயம் validation வேண்டும்!
- **Validate Middleware:** `validate(schema)` middleware `schema.safeParse(req.body)` சரிபார்த்து, பிழை இருந்தால் `400 Bad Request` அனுப்பும்.
