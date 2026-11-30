# Day 130: Third-Party Integration (Payments / AI / Cloud / Socket)

**Schedule:** Month 6 • Week 22 • Day 130 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Integrate at least one high-impact third-party capability into your Capstone: Gemini AI Assistant, Stripe/Razorpay Checkout, Cloudinary File Upload, or Socket.io Live Notifications.

## 2. Key Takeaways
- Keep all third-party API secrets strictly on the Express backend.
- Build graceful fallbacks/mock modes so local development works offline or without paid keys.
- Handle third-party timeouts and rate limits with clear user-facing errors.
- Log integration events for easy debugging.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Third-Party Integration
- **Options:** AI Study/Summary Assistant (Gemini API via backend), Cloud Image Upload (Cloudinary), Payment Checkout (Razorpay/Stripe mock+webhook), அல்லது Live Alerts (Socket.io).
- **Resilience:** External service fail ஆனால் app crash ஆகாமல் graceful fallback & clear error message காட்ட வேண்டும்!
