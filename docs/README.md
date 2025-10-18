# Yangoo API Server

API backend pour l'application mobile Yangoo - Gestion des profils, historiques de trajets et itinéraires sauvegardés.

## 🚀 Démarrage rapide

### Prérequis

- **Node.js** >= 18.0.0
- **MongoDB** installé et en cours d'exécution
- **npm** >= 8.0.0

### Installation

```bash
cd server
npm install
```

### Configuration

Créer un fichier `.env` (ou renommer `.env.example`):

```env
MONGO_URI=mongodb://127.0.0.1:27017/yangoo
PORT=3000
```

### Démarrage

**Mode production:**
```bash
npm start
```

**Mode développement (avec auto-reload):**
```bash
npm run dev
```

Le serveur démarre sur: `http://localhost:3000`

## 📊 Données de test

Pour peupler la base avec des données de test:

```bash
npm run seed
```

Ce script ajoute:
- ✅ 1 profil utilisateur (PIN: 1234)
- ✅ 4 historiques de trajets
- ✅ 4 routes sauvegardées

⚠️ **Attention:** Le seed **supprime** toutes les données existantes avant d'ajouter les nouvelles.

## 🔌 Endpoints API

### Health Check
```http
GET /api/health
```
Réponse: `{ "status": "ok", "time": "..." }`

### Profil

**Récupérer le profil:**
```http
GET /api/profile
```

**Mettre à jour le profil:**
```http
PUT /api/profile
Content-Type: application/json

{
  "name": "Jean Dupont",
  "phone": "+221771234567",
  "email": "jean@example.com",
  "pin": "1234",
  "avatarUrl": "https://..."
}
```

### Historique

**Lister l'historique:**
```http
GET /api/history
```

**Ajouter un historique:**
```http
POST /api/history
Content-Type: application/json

{
  "adresse": "Place de l'Indépendance",
  "ville": "Plateau, Dakar",
  "temps": "Il y a 2h"
}
```

**Supprimer un historique:**
```http
DELETE /api/history/:id
```

### Routes sauvegardées

**Lister les routes:**
```http
GET /api/routes
```

**Ajouter une route:**
```http
POST /api/routes
Content-Type: application/json

{
  "from": "Thiaroye",
  "to": "Plateau"
}
```

**Supprimer une route:**
```http
DELETE /api/routes/:id
```

## 🗂 Structure du projet

```
server/
├── models/           # Modèles Mongoose
│   ├── Profile.js
│   ├── History.js
│   └── Route.js
├── routes/           # Routes Express
│   ├── profile.routes.js
│   ├── history.routes.js
│   └── route.routes.js
├── scripts/          # Scripts utilitaires
│   └── seed.js       # Peuplement de la DB
├── .env              # Variables d'environnement
├── index.js          # Point d'entrée
└── package.json
```

## 🛠 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Démarre le serveur en mode production |
| `npm run dev` | Démarre avec auto-reload (nodemon) |
| `npm run seed` | Peuple la base avec des données de test |
| `npm test` | Lance les tests (à implémenter) |

## 🔧 Dépannage

### Le serveur ne démarre pas

**Vérifier MongoDB:**
```powershell
Get-Service -Name MongoDB
# Si arrêté: Start-Service -Name MongoDB
```

**Tester la connexion MongoDB:**
```powershell
mongosh "mongodb://127.0.0.1:27017/yangoo"
```

### Port 3000 déjà utilisé

**Trouver le processus:**
```powershell
netstat -ano | findstr :3000
```

**Changer le port:**
Édite `.env`:
```env
PORT=3001
```

### Erreur de connexion depuis l'app

**Sur appareil physique:**
- Le serveur doit écouter sur `0.0.0.0` (déjà configuré)
- Firewall Windows doit autoriser le port 3000
- Le téléphone et le PC doivent être sur le même réseau WiFi

**Autoriser dans le pare-feu:**
```powershell
New-NetFirewallRule -DisplayName "Yangoo API" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

## 📝 Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|---------|
| `MONGO_URI` | URI de connexion MongoDB | `mongodb://127.0.0.1:27017/yangoo` |
| `PORT` | Port d'écoute du serveur | `3000` |

## 🔒 Sécurité

⚠️ **Pour la production:**
- [ ] Ajouter validation des entrées (express-validator)
- [ ] Implémenter l'authentification (JWT)
- [ ] Ajouter rate limiting (express-rate-limit)
- [ ] Utiliser helmet.js pour sécuriser les headers
- [ ] Variables d'environnement sécurisées
- [ ] HTTPS avec certificat SSL

## 📚 Technologies

- **Express.js** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **CORS** - Gestion des requêtes cross-origin
- **dotenv** - Variables d'environnement

## 📄 License

ISC

---

**Besoin d'aide ?** Consulte `../DIAGNOSTIC_API.md` dans le projet principal.
