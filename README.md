# SENTOM

Application web de formations avec intelligence artificielle.

## Fonctionnalités actuellement présentes
- Site responsive en français, créole haïtien, anglais et espagnol.
- Catalogue de thèmes : compétences numériques, entrepreneuriat, marketing et vente.
- Formules affichées : Découverte, Complète et Premium.
- Génération de cours via une fonction Netlify et l'API OpenAI, si la clé est configurée.
- Page d'état des six services et endpoint `/.netlify/functions/capabilities`.
- Le formulaire indique clairement qu'il ne transmet pas encore les demandes. Les données personnelles ne sont plus sauvegardées dans le navigateur.
- Manifest, icône SVG et service worker pour l'installation PWA.

## Configuration Netlify
1. Connecter ce dépôt GitHub à Netlify, branche main.
2. Définir le dossier de publication à `.` et le dossier de fonctions à `netlify/functions`.
3. Ajouter `OPENAI_API_KEY` dans les variables d'environnement Netlify. Ne jamais publier cette clé dans le dépôt.
4. Redéployer le site après avoir ajouté la variable.
5. Tester `/.netlify/functions/health`, puis générer un cours depuis le site.

## Fonctions qui nécessitent des comptes externes
Les paiements MonCash, NatCash et cartes bancaires ne sont pas activés. Il faut les identifiants API et l'accord d'un compte marchand, puis développer et tester les webhooks de paiement.
Les comptes clients et abonnements réels nécessitent une base de données et un fournisseur d'authentification.
Le professeur vidéo nécessite un fournisseur d'avatar/voix et ses identifiants API.

Ne pas afficher les plans comme payants tant que les paiements ne sont pas intégrés. Les demandes actuelles du formulaire sont stockées uniquement dans le navigateur de l'utilisateur.
Voir `INTEGRATIONS.md` pour les accès et validations requis avant d'activer les paiements, les comptes clients et le présentateur Premium.
