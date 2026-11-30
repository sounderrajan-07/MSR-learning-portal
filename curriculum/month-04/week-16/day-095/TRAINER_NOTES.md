# Trainer Notes — Day 95: E-Commerce Sprint 6: QA, Bug Fixing & Responsive Polish

**Schedule:** Month 4 • Week 16 • Day 95 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Audit the E-Commerce app end-to-end: test 375px/768px/1280px viewports, verify error/empty/loading states, check console/network for 4xx/5xx errors, and fix edge-case bugs.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Test full user journeys (Browse -> Filter -> Add -> Login -> Checkout -> Order History -> Admin).
- Verify zero horizontal overflow across 375px, 768px, and 1280px screens.
- Check Chrome DevTools Console and Network tabs for uncaught errors or 500s.
- Verify direct URL reloads on /products, /checkout, and /admin work via SPA fallback.

## Live Demo Code
### Program 1: End-to-End QA Smoke Script
```javascript
const qaChecklist = ['Health 200', 'Catalog Filter', 'Cart Qty +/-', 'Auth Guard', 'Checkout Order', 'Mobile 375px'];
console.log('QA Checks:', qaChecklist.length);
```
- **Expected Output:** `QA Checks: 6`
- **Explanation:** Structured release checklist before Month 4 demo.

### Program 2: Safe Error Boundary Fallback UI
```jsx
// Wrap App in a React ErrorBoundary so unexpected render errors show a friendly Reload button instead of a blank white screen.
```
- **Expected Output:** `Graceful fallback UI on unexpected runtime errors.`
- **Explanation:** Essential production React resilience pattern.
