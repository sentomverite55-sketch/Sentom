# SENTOM, préparation des intégrations

Ce dépôt contient les interfaces et fonctions de base. Les services externes ne sont pas considérés comme actifs tant qu'ils ne sont pas configurés et testés.

## 1. MonCash
À fournir par le propriétaire du compte marchand : accès développeur/API officiel, identifiants de test puis de production, URL de retour autorisées et règles de validation des transactions. L'intégration doit vérifier chaque paiement côté serveur et confirmer le statut avec le fournisseur. Ne jamais accepter une simple capture d'écran comme preuve de paiement.

## 2. NatCash
À fournir : documentation API officielle, accès marchand, identifiants de test et de production, mécanisme de notification ou de vérification de transaction. Le nom des variables d'environnement sera défini selon la documentation officielle reçue.

## 3. Visa et Mastercard
Choisir un prestataire qui accepte les entreprises et les paiements dans le pays d'exploitation. Fournir l'accès marchand et les clés de test/production. Ne jamais stocker les numéros de carte ou codes de sécurité dans SENTOM.

## 4. Comptes et abonnements
Choisir un service d'authentification et une base de données. Il faudra créer les profils clients, conserver les abonnements, vérifier les droits d'accès côté serveur et traiter les notifications de paiement. Le stockage local du navigateur ne constitue pas un compte client.

## 5. Formations IA
La fonction `/.netlify/functions/generate-course` utilise `OPENAI_API_KEY` côté serveur. Ajouter cette clé dans Netlify, puis lancer le test IA sur le site. Ne jamais placer la clé dans `index.html` ni dans GitHub.

## 6. Présentateur IA Premium
Choisir un fournisseur qui autorise l'usage commercial et fournit une API de génération vidéo/voix en temps réel ou pré-générée. Il faut les clés API, les droits d'utilisation des avatars/voix et un budget d'utilisation. Le compteur de 3 minutes actuellement visible est une démonstration d'interface, pas une session vidéo connectée.

## Vérification
La fonction `/.netlify/functions/capabilities` affiche les intégrations détectées. Elle ne prouve pas qu'un paiement ou un service externe fonctionne. Chaque intégration doit passer ses propres tests avant activation publique.
