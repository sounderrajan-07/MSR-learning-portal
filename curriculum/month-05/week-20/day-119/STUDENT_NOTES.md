# Day 119: Integrating AI APIs (Gemini/OpenAI) Safely in Node/Express

**Schedule:** Month 5 • Week 20 • Day 119 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Call LLM APIs (Gemini/OpenAI) exclusively from backend Express routes so API keys stay secret, enforce rate limits, validate prompts, and parse structured JSON responses safely.

## 2. Key Takeaways
- Never expose AI API keys in frontend Vite env vars (VITE_*); always proxy through Express.
- Apply rate limiting and max prompt length validation to control AI API costs.
- Sanitize and validate structured JSON outputs from LLMs before using them in code.
- Handle upstream AI timeouts and 429 quota errors gracefully with fallback messages.

## 3. Hands-On Practice Programs
### Program 1: Safe Backend AI Prompt Guard
```javascript
function validatePrompt(prompt) {
  const clean = String(prompt || '').trim();
  if (!clean || clean.length > 2000) throw new Error('Prompt must be 1-2000 characters');
  return clean;
}
console.log(validatePrompt('Explain React useEffect in Tamil'));
```
- **Expected Output:** `Explain React useEffect in Tamil`
- **Explanation:** Caps prompt length before calling paid LLM endpoints.

### Program 2: Safe JSON Extraction from LLM Text
```javascript
function safeParseAiJson(raw, fallback = null) {
  try {
    const stripped = raw.replace(/^```json|```$/g, '').trim();
    return JSON.parse(stripped);
  } catch { return fallback; }
}
console.log(safeParseAiJson('{"tip":"Use const"}'));
```
- **Expected Output:** `{ tip: 'Use const' }`
- **Explanation:** Resiliently parses LLM JSON responses wrapped in markdown fences.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. AI API Integration (Backend-Only Security)
- **பொன்விதி:** `GEMINI_API_KEY` / `OPENAI_API_KEY`-ஐ **ஒருபோதும் React frontend-இல் வைக்கக் கூடாது**! Client -> Express `/api/v1/ai/ask` -> Gemini API என்ற வழியே பாதுகாப்பானது.
- **Cost Control:** User prompt length limit + Rate limiting + Token cap (`maxOutputTokens`).
