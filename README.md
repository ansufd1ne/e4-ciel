# E4 CIEL · révisions quotidiennes

Application web (sans installation ni compte) pour réviser l'E4 du BTS CIEL option IR en 5 à 10 minutes par jour.

## Lancer

- Double-clique sur `index.html` (fonctionne tel quel), ou
- `python3 -m http.server 8765` dans ce dossier puis http://localhost:8765 (permet l'installation sur téléphone comme application et le mode hors ligne).

La progression est stockée dans le navigateur (localStorage). Sauvegarde / transfert : Stats → Exporter / Importer.

## La méthode

- **Répétition espacée (Leitner)** : une bonne réponse espace la carte (1, 2, 4, 8, 16, 32 jours), une erreur la ramène au lendemain et la repose en fin de session.
- **Rappel actif** : on répond avant de voir la correction ; l'indice coûte des points.
- **Alternance des thèmes** : jamais deux questions du même thème d'affilée.
- **Valeurs aléatoires** : 32 exercices recalculent des nombres à chaque fois (IPv4, XOR, dB, débit…).
- **Mini-leçon** à la première rencontre d'un thème, formulaire éclair, mini-sujet chronométré (12 questions, 20 min).
- **Motivation** : XP, niveaux, série de jours, badges, objectif quotidien.

## Contenu

157 questions fixes + 32 générateurs sur les 21 thèmes des fiches du Drive E4 (sujets 2025 Seven-Park et 2026 Cashless), plus des questions SQL / transactions / tests issues du Drive de cours.
Les corrigés sont ceux des fiches : ce ne sont pas des corrigés officiels. Les points marqués ⚠ sont à vérifier avec le professeur.

## Ajouter des questions

`js/data-questions.js` (questions fixes) et `js/generators.js` (valeurs aléatoires). Ensuite : `node tests/check.js` vérifie que chaque réponse affichée est bien acceptée par la correction.
