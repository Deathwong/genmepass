# GenMePass

Application Node.js de génération de mots de passe sécurisés avec interface web moderne (HTML/CSS/JS vanilla).

## Stack

- Node.js
- Express
- Crypto natif Node.js (`crypto.randomInt`)
- Frontend vanilla (pas de framework)

## Installation

```bash
npm install
```

## Lancer l'application

```bash
npm start
```

Puis ouvre:

`http://localhost:3000`

## Structure

```text
genmepass/
├── server.js
├── package.json
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

## API

### Générer un mot de passe

`GET /generate?length=12&uppercase=true&lowercase=true&numbers=true&symbols=true`

Exemple de réponse:

```json
{ "password": "!atQZ#h1S06?" }
```

### Règles serveur

- `length` est borné entre `8` et `64`
- Si aucune option de charset n'est cochée, le serveur bascule par défaut sur les minuscules
- Le mot de passe est généré de manière cryptographiquement sûre

## Fonctionnement Frontend

- Mise à jour instantanée du mot de passe à chaque interaction:
  - `input` sur le slider de longueur
  - `change` sur les checkboxes
  - clic sur le bouton régénérer
- Bouton copier via `navigator.clipboard.writeText()`
- Calcul de force fait côté client (`Faible`, `Moyen`, `Fort`) avec barre/couleur dynamique
- Aucun `form submit`, tout en event listeners JS

## Scripts npm

- `npm start` : démarre le serveur
- `npm run dev` : démarre le serveur (alias actuel)

