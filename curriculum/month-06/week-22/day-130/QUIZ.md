# Quiz — Day 130: Third-Party Integration (Payments / AI / Cloud / Socket)

**Q1.** Why add a timeout (e.g. AbortSignal.timeout(8000)) to external API calls?
   A) Prevents slow third-party APIs from hanging your server/lambda
   B) Makes CSS faster
   C) Compresses JSON
   D) Skips auth

**Q2.** Why include a mock/dev fallback for email or payment gateways?
   A) Allows safe local development and testing without charging real cards
   B) Disables security in prod
   C) Avoids Git
   D) Replaces DB

**Q3.** Where must Stripe/Razorpay/Gemini secret keys be used?
   A) Backend server only
   B) React components
   C) HTML meta tags
   D) URL query

**Q4.** What should happen if a third-party AI or upload service returns 503?
   A) Show a friendly retry message and keep core app working
   B) Crash entire React app
   C) Delete user
   D) Expose API key

**Q5.** Which Node built-in creates an automatic timeout AbortSignal?
   A) AbortSignal.timeout(ms)
   B) setTimeout.abort()
   C) Promise.stop()
   D) http.cancel()

---
## Answer Key
- **Q1:** A (Prevents slow third-party APIs from hanging your server/lambda)
- **Q2:** A (Allows safe local development and testing without charging real cards)
- **Q3:** A (Backend server only)
- **Q4:** A (Show a friendly retry message and keep core app working)
- **Q5:** A (AbortSignal.timeout(ms))
