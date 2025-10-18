# Guide Rapide - Connexion API

## 🎯 Test Rapide (2 minutes)

### 1. Démarrer MongoDB
Vérifie que MongoDB tourne:
```powershell
Get-Service -Name MongoDB
# Si arrêté: Start-Service -Name MongoDB
```

### 2. Démarrer le serveur
```powershell
cd server
npm start
```

**Sortie attendue:**
```
[db] connected
[api] listening on http://localhost:3000
```

### 3. Tester les endpoints
```powershell
# Depuis la racine du projet
.\test-api.ps1
```

Tous les tests doivent passer ✅

### 4. Démarrer l'app
```powershell
npx expo start
```

### 5. Vérifier les logs

Dans Metro bundler, tu dois voir:
```
[API] Fetching profile from http://localhost:3000/api/profile
[API] Profile response status: 200
[API] Fetching history from http://localhost:3000/api/history
[API] History response status: 200
```

## ⚠️ Si ça ne marche pas

### Tu es sur un téléphone physique ?

1. **Trouve ton IP:**
   ```powershell
   ipconfig
   ```
   Cherche `IPv4 Address` (ex: 192.168.1.50)

2. **Change l'URL dans `src/config/api.ts`:**
   ```typescript
   export const API_CONFIG = {
     BASE_URL: 'http://192.168.1.50:3000', // TON IP
   ```

3. **Redémarre Expo:**
   ```powershell
   npx expo start --clear
   ```

### Les données ne s'affichent pas ?

1. **Ajoute des données de test:**
   ```powershell
   curl -X POST http://localhost:3000/api/history -H "Content-Type: application/json" -d "{\"adresse\":\"Thiaroye\",\"ville\":\"Dakar\",\"temps\":\"25 min\"}"
   ```

2. **Vérifie dans MongoDB Compass:**
   - Connexion: `mongodb://127.0.0.1:27017`
   - Base: `yangoo`
   - Collection: `histories`

## 📚 Documentation Complète

Pour un diagnostic approfondi, consulte `DIAGNOSTIC_API.md`

## 🔑 Infos importantes

- **Port serveur:** 3000
- **Base MongoDB:** yangoo
- **Collections:** profiles, histories, routes
- **PIN par défaut:** 1234 (changeable dans le profil)

## ✅ Configuration actuelle

Tous les fichiers utilisent désormais:
- ✅ Configuration centralisée (`src/config/api.ts`)
- ✅ Logs de debug automatiques (préfixe `[API]`)
- ✅ Gestion d'erreurs améliorée
- ✅ Rafraîchissement automatique après sauvegarde

## 🚀 Workflow complet

1. Serveur ON → `cd server && npm start`
2. App ON → `npx expo start`
3. Login avec PIN
4. Home charge l'historique depuis l'API
5. Sauvegarder un trajet → POST vers API
6. Retour Home → refetch automatique → historique mis à jour

---

**Problème persistant ?** Partage les logs `[API]` visibles dans Metro bundler.
