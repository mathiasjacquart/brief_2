# Brief 2 – API NestJS (Adhérents, Matchs, Actualités)

API REST construite avec **NestJS**, gérant des adhérents (avec rôles), des matchs et des actualités. Authentification JWT, persistance SQLite avec TypeORM.

## Stack technique

- **NestJS** 11 – Framework backend
- **TypeORM** + **SQLite** – Persistance des données
- **Passport JWT** – Authentification
- **class-validator** / **class-transformer** – Validation des DTOs
- **bcrypt** – Hachage des mots de passe

## Prérequis

- Node.js (v18+ recommandé)
- npm

## Installation

```bash
npm install
```

## Variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
JWT_SECRET=votre_secret_jwt_long_et_aleatoire
DB_PATH=database.sqlite
PORT=3000
```

- `JWT_SECRET` : secret pour signer les tokens (obligatoire).
- `DB_PATH` : chemin du fichier SQLite (défaut : `database.sqlite`).
- `PORT` : port du serveur (défaut : 3000).

## Lancer l'application

```bash
# Développement (watch)
npm run start:dev

# Production
npm run start

# Build
npm run build
npm run start:prod
```

L’API est disponible sur `http://localhost:3000` (ou le port configuré).

## Rôles des adhérents

| Rôle            | Description                                                        |
| --------------- | ------------------------------------------------------------------ |
| **player**      | Peut s’inscrire et se désinscrire aux matchs.                      |
| **coach**       | Peut créer et modifier les matchs (saisie des scores, adversaire). |
| **contributor** | Peut publier des actualités.                                       |

## Routes de l’API

### Authentification

| Méthode | Route            | Description                                               | Auth |
| ------- | ---------------- | --------------------------------------------------------- | ---- |
| POST    | `/auth/register` | Inscription (email, password, firstName, lastName, role?) | Non  |
| POST    | `/auth/login`    | Connexion                                                 | Non  |
| GET     | `/auth/profile`  | Profil de l’utilisateur connecté                          | JWT  |

### Adhérents

| Méthode | Route          | Description                                                   | Auth |
| ------- | -------------- | ------------------------------------------------------------- | ---- |
| GET     | `/members`     | Liste des adhérents (nom, prénom, date d’inscription, matchs) | JWT  |
| GET     | `/members/:id` | Détail d’un adhérent + matchs                                 | JWT  |

### Matchs

| Méthode | Route                         | Description                                         | Rôle   |
| ------- | ----------------------------- | --------------------------------------------------- | ------ |
| GET     | `/matchs`                     | Liste des matchs + participants                     | —      |
| GET     | `/matchs/:id`                 | Détail d’un match + participants                    | —      |
| POST    | `/matchs`                     | Créer un match (label, date, opponent, scoreFinal?) | Coach  |
| PATCH   | `/matchs/:id`                 | Modifier un match (ex. score, adversaire)           | Coach  |
| POST    | `/matchs/:matchId/register`   | S’inscrire à un match                               | Player |
| DELETE  | `/matchs/:matchId/unregister` | Se désinscrire d’un match                           | JWT    |

### Actualités

| Méthode | Route       | Description                            | Rôle        |
| ------- | ----------- | -------------------------------------- | ----------- |
| GET     | `/news`     | Liste des actualités (avec auteur)     | —           |
| GET     | `/news/:id` | Détail d’une actualité (avec auteur)   | —           |
| POST    | `/news`     | Publier une actualité (title, content) | Contributor |

## Exemples de requêtes (Postman / cURL)

**Inscription :**

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"motdepasse123","firstName":"Jean","lastName":"Dupont"}'
```

**Connexion :**

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"motdepasse123"}'
```

**Route protégée (remplacer `VOTRE_TOKEN` par l’`access_token` reçu) :**

```bash
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

## Règles métier

- Un seul match par jour.
- Un match a un **adversaire** et un **score final** (modifiable par un coach).
- Les **joueurs** peuvent s’inscrire à plusieurs matchs.
- Les **actualités** affichent l’auteur (nom, prénom).

## Scripts utiles

```bash
npm run build      # Compilation
npm run format     # Formatage Prettier
npm run lint       # ESLint + correctifs
npm run test       # Tests unitaires
npm run test:e2e   # Tests e2e
```

## Structure du projet

```
src/
├── auth/          # Authentification JWT, register, login
├── members/       # Adhérents (entité, service, controller)
├── matchs/        # Matchs et inscriptions
├── news/          # Actualités
├── app.module.ts
└── main.ts
```

## Licence

Projet pédagogique – usage non commercial.
