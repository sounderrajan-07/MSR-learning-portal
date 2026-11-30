# Trainer Notes — Day 130: Third-Party Integration (Payments / AI / Cloud / Socket)

**Schedule:** Month 6 • Week 22 • Day 130 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Integrate at least one high-impact third-party capability into your Capstone: Gemini AI Assistant, Stripe/Razorpay Checkout, Cloudinary File Upload, or Socket.io Live Notifications.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Keep all third-party API secrets strictly on the Express backend.
- Build graceful fallbacks/mock modes so local development works offline or without paid keys.
- Handle third-party timeouts and rate limits with clear user-facing errors.
- Log integration events for easy debugging.

## Live Demo Code
### Program 1: Graceful Mock Fallback Pattern
```javascript
async function sendEmailOrMock(to, subject) {
  if (!process.env.SMTP_HOST) {
    console.log(`[MOCK EMAIL] To: ${to} | Subject: ${subject}`);
    return { mocked: true };
  }
  return { mocked: false };
}
console.log(await sendEmailOrMock('user@demo.com', 'Welcome'));
```
- **Expected Output:** `{ mocked: true }`
- **Explanation:** Keeps dev/staging workflows working even without external SMTP credentials.

### Program 2: Timeout Guard with AbortSignal
```javascript
// fetch(externalApiUrl, { signal: AbortSignal.timeout(8000) })
```
- **Expected Output:** `Prevents hanging serverless functions if third-party APIs stall.`
- **Explanation:** Built-in Node 20+ AbortSignal.timeout() resilience.
