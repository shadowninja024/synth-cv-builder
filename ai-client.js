async function callResumeAI({ mode, role, notes, currentMarkdown, provider, apiKey }) {
  const systemPrompt =
    "You are a concise resume writer. Return clean, ATS-friendly GitHub-flavored Markdown only—no preamble, no code fences wrapping the whole document. Emphasize measurable outcomes and clear technical stack.";

  const userPrompt =
    mode === "polish"
      ? `Target role: ${role || "Software / Product Builder"}\nNotes to polish: ${notes || "Improve clarity and impact"}\n\nCurrent Markdown resume:\n${currentMarkdown}`
      : `Create a clean Markdown resume for target role: ${role || "Software Developer"}.\nCandidate notes:\n${notes || "Open-source web tools, Python & JS automation, cloud deployments."}\n\nReference style:\n${currentMarkdown.slice(0, 1200)}`;

  // If user provides a free Gemini key directly in the browser:
  if (provider === "gemini" && apiKey) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }]
      })
    });
    if (!res.ok) throw new Error(`Gemini error (${res.status})`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty Gemini response");
    return text.trim();
  }

  // If user provides a free Groq key directly in the browser:
  if (provider === "groq" && apiKey) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.4
      })
    });
    if (!res.ok) throw new Error(`Groq error (${res.status})`);
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error("Empty Groq response");
    return text.trim();
  }

  // Optional fallback if you deploy a small serverless route on Cloudflare/Vercel:
  const proxyRes = await fetch("/api/resume-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode, role, notes, currentMarkdown, provider })
  });
  if (!proxyRes.ok) {
    throw new Error("Add a free Gemini/Groq key above or connect /api/resume-ai.");
  }
  const proxyData = await proxyRes.json();
  if (!proxyData?.markdown) throw new Error("Invalid proxy response");
  return proxyData.markdown.trim();
}
