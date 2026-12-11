# MongoDB : lancer la base et tester le projet

La base tourne dans un conteneur Docker décrit par `docker-compose.yml`, à la racine du dépôt.
Les données sont gardées dans un volume Docker (`mongo-data`) : elles survivent à un arrêt du conteneur.

## Lancer et arrêter la base

Docker Desktop doit être démarré. Depuis la racine du dépôt :

| Action | Commande |
|---|---|
| Démarrer la base (en arrière-plan) | `docker compose up -d` |
| Voir si elle tourne | `docker compose ps` |
| Voir ses journaux | `docker compose logs -f mongo` |
| Arrêter la base (données conservées) | `docker compose stop` |
| Arrêter et supprimer le conteneur (données conservées) | `docker compose down` |
| Tout supprimer, **données comprises** | `docker compose down -v` |

La base écoute sur `127.0.0.1:27017`, uniquement depuis ta machine. C'est l'adresse de `MONGO_URI` dans `api/.env` :

```
MONGO_URI=mongodb://127.0.0.1:27017/eventoticket
```

## Lancer l'API

```bash
cd api
cp .env.example .env   # une seule fois, puis remplir les secrets et SEED_PASSWORD
npm install            # une seule fois
npm run seed           # remet la base dans l'état de démonstration
npm run dev            # démarre l'API et la relance à chaque modification
```

Vérification : `curl http://localhost:3000/api/v1/health` doit répondre `{"status":"ok"}`.

Pour générer un secret JWT :

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Explorer la base avec mongosh

`mongosh` est inclus dans le conteneur, rien à installer :

```bash
docker exec -it eventoticket-mongo mongosh eventoticket
```

Commandes utiles dans `mongosh` :

| Action | Commande |
|---|---|
| Lister les bases | `show dbs` |
| Changer de base | `use eventoticket` |
| Lister les collections | `show collections` |
| Afficher les utilisateurs | `db.users.find()` |
| Chercher un utilisateur | `db.users.findOne({ email: 'user1@eventoticket.test' })` |
| Compter | `db.users.countDocuments()` |
| Filtrer sur un champ | `db.users.find({ role: 'organizer' })` |
| N'afficher que certains champs | `db.users.find({}, { email: 1, role: 1 })` |
| Modifier un document | `db.users.updateOne({ email: '...' }, { $set: { firstName: 'Test' } })` |
| Supprimer un document | `db.users.deleteOne({ email: '...' })` |
| Voir les index d'une collection | `db.users.getIndexes()` |
| Vider une collection | `db.users.deleteMany({})` |
| Supprimer toute la base | `db.dropDatabase()` |
| Quitter | `exit` |

Mongoose nomme les collections au pluriel et en minuscules : le modèle `User` donne la collection `users`.

Pour lancer une seule commande sans ouvrir de session :

```bash
docker exec eventoticket-mongo mongosh eventoticket --quiet --eval "db.users.find({}, { email: 1, role: 1 })"
```

## Tester l'API avec curl

Les comptes de démonstration (`npm run seed`) utilisent le mot de passe `SEED_PASSWORD` de `api/.env`.
Les exemples ci-dessous supposent `SEED_PASSWORD=MotDePasseDemo2026`.

```bash
API=http://localhost:3000/api/v1

# Inscription
curl -i -X POST $API/users -H 'Content-Type: application/json' \
  -d '{"firstName":"Jean","lastName":"Test","email":"jean@example.com","password":"un-mot-de-passe-long","role":"user"}'

# Connexion : -c enregistre le cookie de rafraîchissement dans cookies.txt
curl -i -c cookies.txt -X POST $API/tokens -H 'Content-Type: application/json' \
  -d '{"email":"user1@eventoticket.test","password":"MotDePasseDemo2026"}'

# Copier le accessToken de la réponse précédente
TOKEN=colle-le-jeton-ici

# Mon profil
curl -i $API/users/me -H "Authorization: Bearer $TOKEN"

# Nouveau jeton d'accès : -b renvoie le cookie enregistré
curl -i -b cookies.txt -X POST $API/access-tokens

# Déconnexion
curl -i -X DELETE $API/tokens
```

`-i` affiche les en-têtes de la réponse (`Location`, `Set-Cookie`, `WWW-Authenticate`…).

## En cas de problème

| Symptôme | Piste |
|---|---|
| `Cannot connect to the Docker daemon` | Docker Desktop n'est pas lancé |
| `port is already allocated` sur 27017 | Un autre MongoDB tourne déjà : `lsof -iTCP:27017 -sTCP:LISTEN` pour le trouver |
| L'API affiche `ECONNREFUSED 127.0.0.1:27017` | La base n'est pas démarrée : `docker compose up -d` |
| `Variable d'environnement manquante` au démarrage de l'API | Compléter `api/.env` d'après `api/.env.example` |
