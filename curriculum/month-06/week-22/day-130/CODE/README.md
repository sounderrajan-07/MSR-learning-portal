# Day 130 Code Demos — Third-Party Integration (Payments / AI / Cloud / Socket)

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
