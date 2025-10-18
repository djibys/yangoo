# Yangoo - Application de Navigation

Application mobile React Native avec backend Node.js/Express.

## 🚀 Démarrage Rapide

### 1. Backend
```powershell
cd server
npm install
npm run seed    # Peupler la base
npm start       # Démarrer serveur
```

### 2. Frontend
```powershell
npm install
npm start       # Démarrer Expo
```

### 3. Login
- Code PIN: **1234**

## ⚙️ Configuration

**Backend** (`server/.env`):
```env
MONGO_URI=mongodb://127.0.0.1:27017/yangoo
PORT=3000
```

**Frontend** (`src/config/api.ts`):
```typescript
BASE_URL: 'http://192.168.1.29:3000'  # Device physique (IP actuelle)
// BASE_URL: 'http://localhost:3000'  # Pour émulateur
```

**Pour changer l'IP:**
1. Trouve ton IP: `ipconfig`
2. Modifie `src/config/api.ts`
3. Relance l'app

## 📁 Structure

```
yangoo/
├── src/          # Frontend React Native
├── server/       # Backend API
├── assets/       # Images, fonts
└── docs/         # Documentation
```

## 🔌 API Endpoints

- `GET /api/health` - Health check
- `GET/PUT /api/profile` - Profil utilisateur
- `GET/POST /api/history` - Historique trajets
- `GET/POST /api/routes` - Routes sauvegardées

## ✨ Fonctionnalités

- ✅ Authentification PIN
- ✅ Profil (nom, téléphone, photo de galerie)
- ✅ Planificateur d'itinéraire avec carte
- ✅ Géolocalisation temps réel
- ✅ Historique trajets (API)
- ✅ Mode sombre
- ✅ Détection connexion internet

## 🧪 Test Rapide

```powershell
# Dans navigateur ou PowerShell
http://192.168.1.30:3000/api/health
```

Résultat attendu: `{"status":"ok",...}`

## 🐛 Problèmes ?

**"Network request failed"**
- Vérifie que le serveur tourne: `cd server && npm start`
- Vérifie l'IP dans `src/config/api.ts`

**Base vide**
- `cd server && npm run seed`

**MongoDB arrêté**
- `Start-Service -Name MongoDB`

## 📚 Documentation Complète

- **PROJET_FINAL.md** - Récapitulatif complet du projet
- **PURGE_RECAP.md** - Changements récents

## 🎯 Prérequis

- Node.js >= 18
- MongoDB
- Expo CLI

## 📝 License

ISC
