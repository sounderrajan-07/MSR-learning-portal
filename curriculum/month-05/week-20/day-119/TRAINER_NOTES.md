# Trainer Notes — Day 119: Integrating AI APIs (Gemini/OpenAI) Safely in Node/Express

**Schedule:** Month 5 • Week 20 • Day 119 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Call LLM APIs (Gemini/OpenAI) exclusively from backend Express routes so API keys stay secret, enforce rate limits, validate prompts, and parse structured JSON responses safely.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Never expose AI API keys in frontend Vite env vars (VITE_*); always proxy through Express.
- Apply rate limiting and max prompt length validation to control AI API costs.
- Sanitize and validate structured JSON outputs from LLMs before using them in code.
- Handle upstream AI timeouts and 429 quota errors gracefully with fallback messages.

## Live Demo Code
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
