exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: corsHeaders(), body: "" };
  if (event.httpMethod !== "POST") return json(405, { error: "Méthode non autorisée." });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return json(503, { error: "La clé OPENAI_API_KEY n'est pas configurée dans Netlify." });
  let input;
  try { input = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "Requête invalide." }); }
  const topic = String(input.topic || "").trim().slice(0, 1200);
  const level = String(input.level || "Débutant").slice(0, 40);
  const language = String(input.language || "fr").slice(0, 8);
  if (topic.length < 3) return json(400, { error: "Indiquez un sujet plus précis." });
  const languageName = ({ fr: "français", ht: "créole haïtien", en: "anglais", es: "espagnol" })[language] || "français";
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "Vous êtes un formateur pédagogique. Créez un cours structuré, exact et pratique avec objectifs, 4 modules progressifs, explications, exemples, exercices et corrigé. Répondez uniquement dans la langue demandée. N'inventez pas de faits.",
        input: "Langue : " + languageName + "\nNiveau : " + level + "\nSujet : " + topic,
        max_output_tokens: 2200
      })
    });
    const data = await response.json();
    if (!response.ok) return json(response.status, { error: data.error?.message || "Le service IA a refusé la demande." });
    const course = (data.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n");
    if (!course) return json(502, { error: "Aucun contenu de formation reçu." });
    return json(200, { course });
  } catch (error) {
    return json(502, { error: "Impossible de joindre le service IA. Réessayez." });
  }
};
function corsHeaders() { return { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS" }; }
function json(statusCode, body) { return { statusCode, headers: { ...corsHeaders(), "Content-Type": "application/json" }, body: JSON.stringify(body) }; }
