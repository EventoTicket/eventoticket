# Eventoticket : API

Node.js 22 ou plus récent, et une base MongoDB (Atlas ou locale).

```bash
npm install
```

```bash
cp .env.example .env
```

Renseignez `MONGO_URI` et les deux secrets dans `.env`, puis lancez :

```bash
npm run dev
```

Vérification : `http://localhost:3000/api/v1/health` répond `{"status":"ok"}`.

| Fichier | Rôle |
|---|---|
| `src/index.js` | Point d'entrée : connecte la base, démarre le serveur et le planificateur |
| `src/app.js` | Construit l'application Koa, sans la démarrer |
| `src/db.js` | Connexion à MongoDB |
| `src/config.js` | Variables d'environnement |
| `src/router.js` | Routes sous `/api/v1` |
| `src/scheduler.js` | Expiration périodique des réservations |
| `src/modules/` | Vos modules : `auth`, `catalog`, `booking`, `payment` |
