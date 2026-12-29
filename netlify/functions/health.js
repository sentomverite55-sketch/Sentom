exports.handler = async () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return json(503, { ok: false, error: "La clé OPENAI_API_KEY est absente des variables d'environnement Netlify." });
  }
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: "Répondez uniquement par le mot OK.",
        max_output_tokens: 8
      })
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      const message = data.error?.message || "OpenAI a refusé la connexion.";
      return json(response.status, { ok: false, error: message });
    }
    return json(200, { ok: true, message: "Connexion IA opérationnelle. La clé API est valide." });
  } catch {
    return json(502, { ok: false, error: "Netlify ne parvient pas à joindre le service OpenAI. Réessayez." });
  }
};
function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify(body)
  };
}
