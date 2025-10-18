# 🚗 Yangoo - Récapitulatif Projet Final

## 📋 Informations Projet

**Nom:** Yangoo
**Type:** Application mobile de navigation
**Frontend:** React Native + Expo
**Backend:** Node.js + Express + MongoDB
**Version:** 1.0.0

## 📁 Structure Projet

```
yangoo/
├── src/                          # FRONTEND
│   ├── components/               # Composants réutilisables
│   │   ├── home.tsx             # Écran principal
│   │   ├── Splash.tsx           # Écran splash
│   │   ├── PinLogin.tsx         # Authentification PIN
│   │   ├── BannerCard.tsx       # Bannières
│   │   └── MapPreview.tsx       # Aperçu carte
│   │
│   ├── screens/                  # Écrans
│   │   ├── ProfileScreen.tsx    # Gestion profil
│   │   ├── PositionScreen.tsx   # Position actuelle
│   │   ├── RoutePlannerScreen.tsx # Planificateur
│   │   └── NoInternetScreen.tsx # Écran hors ligne
│   │
│   ├── navigations/              # Navigation
│   │   ├── AppBar.tsx           # Barre navigation
│   │   └── MenuBurger.tsx       # Menu latéral
│   │
│   ├── styles/                   # Styles
│   ├── data/                     # Données locales
│   └── config/
│       └── api.ts               # ⚙️ Configuration API
│
├── server/                       # BACKEND
│   ├── models/                   # Modèles MongoDB
│   │   ├── Profile.js           # Profil utilisateur
│   │   ├── History.js           # Historique trajets
│   │   └── Route.js             # Routes sauvegardées
│   │
│   ├── routes/                   # Routes API
│   │   ├── profile.routes.js
│   │   ├── history.routes.js
│   │   └── route.routes.js
│   │
│   ├── scripts/                  # Scripts utilitaires
│   │   ├── seed.js              # Peupler DB
│   │   └── check-mongo.js       # Vérifier MongoDB
│   │
│   ├── index.js                  # Point d'entrée
│   ├── package.json              # Dépendances backend
│   └── .env                      # Variables environnement
│
├── assets/                       # Images, fonts
├── docs/                         # Documentation
├── App.tsx                       # Point d'entrée app
├── package.json                  # Dépendances frontend
├── app.json                      # Config Expo
└── README.md                     # Documentation principale
```

## ⚙️ Configuration Actuelle

### Backend (`server/.env`)
```env
MONGO_URI=mongodb://127.0.0.1:27017/yangoo
PORT=3000
```

### Frontend (`src/config/api.ts`)
```typescript
BASE_URL: 'http://192.168.1.30:3000'
```

**Important:**
- `localhost:3000` → pour émulateur
- `192.168.1.30:3000` → pour device physique (IP actuelle)

## 🚀 Démarrage

### 1. MongoDB
```powershell
Get-Service -Name MongoDB
Start-Service -Name MongoDB  # Si arrêté
```

### 2. Backend
```powershell
cd server
npm install                  # 1ère fois uniquement
npm run seed                 # Peupler la base
npm start                    # Démarrer serveur
```

### 3. Frontend
```powershell
npm install                  # 1ère fois uniquement
npm start                    # Démarrer Expo
```

## 🔑 Authentification

**Code PIN par défaut:** `1234`

Le PIN est stocké dans la base MongoDB et peut être changé via l'écran Profil.

## 🎯 Fonctionnalités Implémentées

### ✅ Frontend

1. **Authentification**
   - Écran PIN (4 chiffres)
   - Validation contre base de données
   - Fallback local si API indisponible

2. **Écran Home**
   - Cartes de navigation
   - Barre de recherche destination
   - Historique des trajets (depuis API)
   - Bannières publicitaires
   - Menu burger

3. **Profil Utilisateur**
   - Modification nom/téléphone
   - Sélection photo (galerie)
   - Affichage PIN actuel
   - Changement de PIN avec confirmation
   - Sauvegarde dans MongoDB via API
   - PIN synchronisé avec la connexion

4. **Planificateur d'Itinéraire**
   - Saisie départ/arrivée
   - Géolocalisation temps réel
   - Affichage carte interactive
   - Sauvegarde trajets

5. **Fonctionnalités Transversales**
   - Détection connexion internet
   - Mode sombre/clair
   - Gestion offline
   - Logs debug `[API]`

### ✅ Backend

1. **API RESTful**
   - Health check: `GET /api/health`
   - Profil: `GET/PUT /api/profile`
   - Historique: `GET/POST/DELETE /api/history`
   - Routes: `GET/POST/DELETE /api/routes`

2. **Base de Données**
   - MongoDB avec Mongoose
   - Collections: profiles, histories, routes
   - Seed automatique avec données test

3. **Sécurité & Performance**
   - CORS activé
   - Écoute sur 0.0.0.0 (accessible LAN)
   - Variables d'environnement (.env)
   - Gestion erreurs

## 📡 API Endpoints

### Health Check
```http
GET /api/health
```
**Réponse:** `{"status":"ok","time":"..."}`

### Profil
```http
GET /api/profile
```
**Réponse:** `{"name":"...","phone":"...","pin":"...","avatarUrl":"..."}`

```http
PUT /api/profile
Content-Type: application/json

{
  "name": "Nom",
  "phone": "+221771234567",
  "pin": "1234",
  "avatarUrl": "..."
}
```

### Historique
```http
GET /api/history
```
**Réponse:** `[{"_id":"...","adresse":"...","ville":"...","temps":"..."}]`

```http
POST /api/history
Content-Type: application/json

{
  "adresse": "Thiaroye",
  "ville": "Dakar",
  "temps": "25 min"
}
```

### Routes
```http
GET /api/routes
```

```http
POST /api/routes
Content-Type: application/json

{
  "from": "Thiaroye",
  "to": "Plateau"
}
```

## 🧪 Tests

### Test Backend
```powershell
# Vérifier MongoDB
cd server
node scripts/check-mongo.js

# Peupler base
npm run seed

# Tester endpoints
# Dans navigateur: http://192.168.1.30:3000/api/health
```

### Test Frontend
1. Lance l'app
2. Vérifie logs Metro pour `[API]`
3. Login avec PIN `1234`
4. Teste chaque fonctionnalité

## 🔧 Dépendances

### Frontend
```json
{
  "expo": "54.0.13",
  "react-native": "0.81.4",
  "react-native-maps": "1.20.1",
  "expo-location": "~19.0.7",
  "expo-image-picker": "^17.0.8",
  "expo-network": "~8.0.7"
}
```

### Backend
```json
{
  "express": "^4.19.2",
  "mongoose": "^8.5.1",
  "cors": "^2.8.5",
  "dotenv": "^16.4.5",
  "nodemon": "^3.1.10"
}
```

## 🐛 Problèmes Connus & Solutions

### "Network request failed"
- **Cause:** Serveur non démarré ou mauvaise IP
- **Solution:** Vérifie `cd server && npm start` et IP dans `src/config/api.ts`

### Base de données vide
- **Cause:** Pas de données dans MongoDB
- **Solution:** `cd server && npm run seed`

### MongoDB non démarré
- **Solution:** `Start-Service -Name MongoDB`

### Port 3000 occupé
- **Solution:** Change le port dans `server/.env` ET `src/config/api.ts`

## 📱 Device Physique

### Configuration
1. **Trouve ton IP:** `ipconfig` → IPv4 Address
2. **Modifie** `src/config/api.ts`:
   ```typescript
   BASE_URL: 'http://TON_IP:3000'
   ```
3. **Assure-toi:**
   - PC et téléphone sur même WiFi
   - Pare-feu autorise port 3000

### Autoriser Pare-feu
```powershell
New-NetFirewallRule -DisplayName "Yangoo API" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

## 📊 Données de Test

Après `npm run seed`:
- **Profil:** Utilisateur Test (PIN: 1234)
- **Historique:** 4 trajets
- **Routes:** 4 itinéraires sauvegardés

## 🎨 Personnalisation

### Changer le PIN par défaut
1. Lance le seed: `cd server && npm run seed`
2. OU dans l'app: Menu → Profil → Changer le PIN

### Changer les couleurs
- Édite `src/styles/*Styles.ts`
- Mode sombre déjà implémenté (switch dans menu)

### Ajouter des bannières
- Ajoute images dans `assets/`
- Modifie `src/data/photoData.ts`

## 🚢 Déploiement (Future)

### Backend
- **Railway / Heroku / Render**
- Variable `MONGO_URI` → MongoDB Atlas
- Variable `PORT` → fourni par plateforme

### Frontend
- **Expo EAS Build**
- `npx eas build --platform android`
- Modifier `BASE_URL` pour URL production

## 📝 Changelog

### Version 1.0.0
- ✅ Architecture frontend/backend séparée
- ✅ Authentification PIN
- ✅ CRUD complet profil
- ✅ Historique trajets via API
- ✅ Planificateur avec géolocalisation
- ✅ Mode offline
- ✅ Mode sombre
- ✅ Documentation complète

## 🔜 Améliorations Futures

1. **Backend**
   - Authentification JWT
   - Upload images vers serveur/cloud
   - Rate limiting
   - Tests unitaires

2. **Frontend**
   - Itinéraires multi-étapes
   - Partage de position
   - Notifications push
   - Cache persistant (AsyncStorage)

3. **Features**
   - Estimation temps/distance réelle
   - Trafic en temps réel
   - Points d'intérêt
   - Mode hors ligne complet

---

## 🎯 État Actuel du Projet

**✅ PRODUCTION READY**

- Code nettoyé et optimisé
- Documentation complète
- API fonctionnelle
- Tests manuels OK
- Prêt pour déploiement

**Configuration Actuelle:**
- IP Backend: `192.168.1.29:3000`
- MongoDB: Local (`127.0.0.1:27017`)
- PIN par défaut: `1234` (modifiable dans Profil)

---

**Pour démarrer:** `cd server && npm start` puis `npm start`
