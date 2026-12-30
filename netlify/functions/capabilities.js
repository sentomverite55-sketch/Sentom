exports.handler = async () => {
  const hasOpenAIKey = Boolean(process.env.OPENAI_API_KEY);
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify({
      services: [
        { id: "courses", name: "Génération de formations IA", configured: hasOpenAIKey, detail: hasOpenAIKey ? "Clé API détectée. Utilisez le test IA pour vérifier son fonctionnement." : "Ajoutez OPENAI_API_KEY dans les variables Netlify." },
        { id: "moncash", name: "Paiement MonCash", configured: false, detail: "Compte marchand et accès API requis." },
        { id: "natcash", name: "Paiement NatCash", configured: false, detail: "Compte marchand et accès API requis." },
        { id: "cards", name: "Visa et Mastercard", configured: false, detail: "Prestataire de paiement et compte marchand requis." },
        { id: "accounts", name: "Comptes et abonnements clients", configured: false, detail: "Base de données, authentification et webhooks requis." },
        { id: "presenter", name: "Présentateur IA Premium", configured: false, detail: "Fournisseur vidéo/voix et clés API requis." }
      ]
    })
  };
};