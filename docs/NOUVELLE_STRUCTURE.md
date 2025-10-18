# 📁 Nouvelle Structure du Projet Yangoo

## 🎯 Objectif

Séparer clairement le **frontend** (React Native) et le **backend** (API) pour:
- ✅ Meilleure organisation du code
- ✅ Gestion des dépendances indépendante
- ✅ Déploiement séparé
- ✅ Travail en équipe facilité
- ✅ Clarté pour Git/GitHub

## 📂 Structure actuelle (mélangée)

```
react native/
└── yangoo/
    ├── src/              ← Frontend React Native
    ├── assets/           ← Frontend
    ├── server/           ← Backend (mélangé!)
    ├── package.json      ← Frontend
    ├── app.json          ← Frontend
    └── ...
```

❌ **Problème:** Backend et frontend dans le même dossier → confusion

## 📂 Nouvelle structure (séparée)

```
react native/
├── yangoo-client/        ← FRONTEND UNIQUEMENT
│   ├── src/
│   ├── assets/
│   ├── package.json      (React Native, Expo)
│   ├── app.json
│   ├── App.tsx
│   └── README.md
│
└── yangoo-server/        ← BACKEND UNIQUEMENT
    ├── models/
    ├── routes/
    ├── scripts/
    ├── package.json      (Express, Mongoose)
    ├── index.js
    ├── .env
    └── README.md
```

✅ **Avantages:**
- Séparation claire des responsabilités
- Chaque projet a ses propres `node_modules`
- Chaque projet peut être versionné indépendamment
- Déploiement facilité (frontend sur Vercel/Netlify, backend sur Heroku/Railway)

## 🚀 Comment restructurer

### Option 1: Script automatique (recommandé)

```powershell
# Depuis le dossier yangoo actuel
.\RESTRUCTURE.ps1
```

Le script va:
1. ✅ Créer `yangoo-client/` avec tout le frontend
2. ✅ Créer `yangoo-server/` avec tout le backend
3. ✅ Copier les fichiers dans les bons dossiers
4. ✅ Créer des README.md adaptés
5. ✅ Te donner les commandes pour démarrer

### Option 2: Manuel

```powershell
# Remonter d'un niveau
cd ..

# Créer les nouveaux dossiers
mkdir yangoo-client
mkdir yangoo-server

# Copier le serveur
Copy-Item -Path "yangoo\server\*" -Destination "yangoo-server\" -Recurse

# Copier le client (tout sauf server)
Get-ChildItem -Path "yangoo" | Where-Object { $_.Name -ne "server" -and $_.Name -ne "node_modules" } | Copy-Item -Destination "yangoo-client\" -Recurse
```

## 📝 Après la restructuration

### 1. Backend (yangoo-server)

```powershell
cd yangoo-server

# Installer les dépendances
npm install

# Vérifier MongoDB
npm run check

# Peupler la DB
npm run seed

# Démarrer
npm start
```

### 2. Frontend (yangoo-client)

```powershell
cd yangoo-client

# Installer les dépendances
npm install

# Démarrer Expo
npm start
```

### 3. Configuration

**Frontend** (`yangoo-client/src/config/api.ts`):
```typescript
export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.175:3000', // TON IP
  ...
}
```

**Backend** (`yangoo-server/.env`):
```env
MONGO_URI=mongodb://127.0.0.1:27017/yangoo
PORT=3000
```

## 🗂 Détails de chaque dossier

### yangoo-client/ (Frontend)

```
yangoo-client/
├── src/
│   ├── components/       (Home, Splash, PinLogin...)
│   ├── screens/          (ProfileScreen, RoutePlannerScreen...)
│   ├── navigations/      (AppBar, MenuBurger...)
│   ├── styles/           (homeStyles, menuStyles...)
│   ├── data/             (authData, carteData...)
│   └── config/           (api.ts)
├── assets/               (images, fonts...)
├── App.tsx               (Point d'entrée)
├── package.json          (React Native, Expo, maps...)
├── app.json              (Config Expo)
└── README.md
```

**Dépendances principales:**
- react-native
- expo
- react-native-maps
- expo-location
- expo-image-picker

### yangoo-server/ (Backend)

```
yangoo-server/
├── models/
│   ├── Profile.js
│   ├── History.js
│   └── Route.js
├── routes/
│   ├── profile.routes.js
│   ├── history.routes.js
│   └── route.routes.js
├── scripts/
│   ├── seed.js
│   └── check-mongo.js
├── index.js              (Point d'entrée)
├── package.json          (Express, Mongoose...)
├── .env                  (Variables d'env)
├── .gitignore
├── README.md
└── START.md
```

**Dépendances principales:**
- express
- mongoose
- cors
- dotenv

## 🔄 Workflow de développement

### Développement local

**Terminal 1 - Backend:**
```powershell
cd yangoo-server
npm start
# Écoute sur http://localhost:3000
```

**Terminal 2 - Frontend:**
```powershell
cd yangoo-client
npm start
# Démarre Expo
```

### Test complet

```powershell
# Backend
cd yangoo-server
.\test-endpoints.ps1

# Frontend
# Lance l'app sur émulateur/device
# Vérifie la connexion API dans les logs Metro
```

## 📦 Git/GitHub

Deux options:

### Option A: 2 repos séparés (recommandé)

```powershell
# Backend
cd yangoo-server
git init
git add .
git commit -m "Initial backend commit"
git remote add origin https://github.com/ton-compte/yangoo-server.git
git push -u origin main

# Frontend
cd yangoo-client
git init
git add .
git commit -m "Initial frontend commit"
git remote add origin https://github.com/ton-compte/yangoo-client.git
git push -u origin main
```

### Option B: Monorepo (1 seul repo)

```powershell
cd "react native"
git init
git add yangoo-client yangoo-server
git commit -m "Initial commit: frontend + backend"
git remote add origin https://github.com/ton-compte/yangoo.git
git push -u origin main
```

## 🚢 Déploiement

### Backend (API)

**Railway / Heroku / Render:**
```powershell
cd yangoo-server
# Push vers le service
# Configure MONGO_URI en variable d'environnement
```

### Frontend (App mobile)

**Expo EAS:**
```powershell
cd yangoo-client
npx eas build --platform android
npx eas submit --platform android
```

## ✅ Checklist après restructuration

- [ ] `yangoo-server/` démarre sans erreur (`npm start`)
- [ ] `yangoo-client/` démarre sans erreur (`npm start`)
- [ ] L'app se connecte à l'API (vérifier logs `[API]`)
- [ ] L'historique s'affiche (données depuis l'API)
- [ ] Le profil se met à jour (photo, nom, PIN)
- [ ] Supprimer l'ancien dossier `yangoo/`

## 💡 Conseils

1. **Teste avant de supprimer** l'ancien dossier
2. **Commit régulièrement** dans Git
3. **Documente les changements** dans les README
4. **Variables d'env**: Jamais dans Git, toujours dans `.env`
5. **node_modules/**: Toujours dans `.gitignore`

## 🆘 En cas de problème

Si quelque chose ne marche pas après la restructuration:

1. **Vérifier les paths** dans `api.ts`
2. **Réinstaller les dépendances**: `npm install`
3. **Vérifier MongoDB**: `npm run check` (backend)
4. **Logs**: Regarder Metro bundler (frontend) et console serveur
5. **Restaurer**: Le script fait des backups automatiques

---

**La séparation frontend/backend est une best practice pour tous les projets modernes !** 🎯
