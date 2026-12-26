// Any OpenAI-compatible provider (Groq by default). Returns null on any failure so callers can fall back.
exports.llm = async (system, user) => {
  const key = process.env.LLM_API_KEY;
  if (!key) return null;
  const model = process.env.LLM_MODEL || 'openai/gpt-oss-20b';
  try {
    const r = await fetch(process.env.LLM_URL || 'https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST', signal: AbortSignal.timeout(4000),
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model, temperature: .4, max_tokens: 500, ...(model.includes('gpt-oss') && { reasoning_effort: 'low' }),
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }) });
    if (!r.ok) { console.warn('LLM request failed:', r.status); return null; }
    return (await r.json()).choices[0].message.content?.trim() || null;
  } catch { return null; }
};
