# Eventoticket

Plateforme de billetterie en ligne : une API REST (Koa, MongoDB) et son client (Vue, Quasar).

| Dossier ou fichier | Contenu |
|---|---|
| `api/` | L'API REST |
| `client/` | L'application cliente |
| `openapi.yaml` | Le contrat OpenAPI 3.1 de l'API |
| `docker-compose.yml` | La base MongoDB |
| `mongodb.md` | Lancer la base, l'explorer et tester l'API |

## Prérequis

- Node.js 22.12 ou plus récent
- Docker (pour MongoDB)

## Installation

### 1. La base

Depuis la racine du dépôt :

```bash
docker compose up -d
```

### 2. L'API

```bash
cd api
npm install
cp .env.example .env
```

Dans `api/.env`, renseigner :

- `JWT_ACCESS_SECRET` et `JWT_REFRESH_SECRET` : deux secrets différents, générés avec
  `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`
- `SEED_PASSWORD` : le mot de passe des comptes de démonstration (12 caractères au moins)

Puis :

```bash
npm run seed   # données de démonstration
npm run dev    # http://localhost:3000/api/v1
```

Vérification : `http://localhost:3000/api/v1/health` répond `{"status":"ok"}`.

### 3. Le client

```bash
cd client
npm install
npm run dev    # http://localhost:9000
```

Tester avec Chrome ou Firefox : ils acceptent le cookie `Secure` de l'API sur `localhost`.

## Comptes de démonstration

Tous utilisent le mot de passe `SEED_PASSWORD` de `api/.env`.

| Compte | Rôle |
|---|---|
| `organizer1@eventoticket.test` | organizer |
| `organizer2@eventoticket.test` | organizer |
| `user1@eventoticket.test` | user |
| `user2@eventoticket.test` | user |
