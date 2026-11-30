function safeParseAiJson(raw, fallback = null) {
  try {
    const stripped = raw.replace(/^```json|```$/g, '').trim();
    return JSON.parse(stripped);
  } catch { return fallback; }
}
console.log(safeParseAiJson('{"tip":"Use const"}'));
