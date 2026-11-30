# Teaching Script — Day 130: Third-Party Integration (Payments / AI / Cloud / Socket)

## Opening Hook (5 min)
"Today on Day 130, we master **Third-Party Integration (Payments / AI / Cloud / Socket)** — Integrate at least one high-impact third-party capability into your Capstone: Gemini AI Assistant, Stripe/Razorpay Checkout, Cloudinary File Upload, or Socket.io Live Notifications."

## Concept Walkthrough
- Keep all third-party API secrets strictly on the Express backend.
- Build graceful fallbacks/mock modes so local development works offline or without paid keys.
- Handle third-party timeouts and rate limits with clear user-facing errors.
- Log integration events for easy debugging.

## Live Coding Walkthrough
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
