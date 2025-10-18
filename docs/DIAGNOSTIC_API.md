# Diagnostic de liaison API - Yangoo

## 🔧 Fichiers modifiés

Tous les fichiers utilisent désormais la configuration centralisée (`src/config/api.ts`) avec logs de debug automatiques:

- ✅ `src/config/api.ts` (nouveau) - Configuration centralisée
- ✅ `App.tsx` - Profil (GET/PUT)
- ✅ `src/components/home.tsx` - Historique et Routes (GET)
- ✅ `src/components/PinLogin.tsx` - PIN du profil (GET)
- ✅ `src/screens/RoutePlannerScreen.tsx` - Sauvegarde (POST)
- ✅ `server/.env` - Variables d'environnement serveur

## 📋 Checklist de vérification

### 1. Vérifier que MongoDB tourne

```powershell
# Vérifier le service MongoDB
Get-Service -Name MongoDB

# Si le service n'est pas démarré
Start-Service -Name MongoDB
```

**OU** si tu utilises MongoDB installé manuellement:
```powershell
# Chercher le processus mongod
Get-Process mongod
```

### 2. Démarrer le serveur backend

```powershell
cd server
npm start
```

**Sortie attendue:**
```
[db] connected
[api] listening on http://localhost:3000
```

### 3. Tester les endpoints manuellement

**Health Check:**
```powershell
curl http://localhost:3000/api/health
```
Réponse attendue: `{"status":"ok","time":"..."}`

**Profile:**
```powershell
curl http://localhost:3000/api/profile
```
Réponse attendue: objet JSON avec `name`, `phone`, etc.

**History:**
```powershell
curl http://localhost:3000/api/history
```
Réponse attendue: tableau JSON (peut être vide `[]`)

**Routes:**
```powershell
curl http://localhost:3000/api/routes
```
Réponse attendue: tableau JSON (peut être vide `[]`)

### 4. Ajouter des données de test

**Créer un profil:**
```powershell
curl -X PUT http://localhost:3000/api/profile -H "Content-Type: application/json" -d '{\"name\":\"Test User\",\"phone\":\"0000000000\",\"pin\":\"1234\"}'
```

**Ajouter un historique:**
```powershell
curl -X POST http://localhost:3000/api/history -H "Content-Type: application/json" -d '{\"adresse\":\"Thiaroye\",\"ville\":\"Dakar\",\"temps\":\"25 min\"}'
```

**Ajouter une route:**
```powershell
curl -X POST http://localhost:3000/api/routes -H "Content-Type: application/json" -d '{\"from\":\"Thiaroye\",\"to\":\"Plateau\"}'
```

### 5. Vérifier MongoDB Compass

1. Ouvre MongoDB Compass
2. Connecte-toi à: `mongodb://127.0.0.1:27017`
3. Sélectionne la base `yangoo`
4. Vérifie les collections:
   - `profiles` → doit contenir au moins 1 document
   - `histories` → peut contenir des documents
   - `routes` → peut contenir des documents

### 6. Vérifier les logs de l'app React Native

Dans Metro bundler/terminal Expo, cherche les logs `[API]`:

```
[API] Fetching profile from http://localhost:3000/api/profile
[API] Profile response status: 200
[API] Profile data received: {...}
[API] Fetching history from http://localhost:3000/api/history
[API] History response status: 200
[API] History items count: 3
```

## 🔍 Diagnostic selon les erreurs

### Erreur: "Network request failed" ou "TypeError: Network request failed"

**Cause:** L'app ne peut pas joindre le serveur.

**Solutions:**

#### A. Tu testes sur émulateur/simulateur:
- ✅ `localhost:3000` devrait fonctionner
- Vérifie que le serveur est bien démarré

#### B. Tu testes sur un appareil physique (téléphone/tablette):
- ❌ `localhost` ne fonctionne PAS
- Tu dois utiliser l'IP locale de ton PC

**Trouver ton IP locale:**
```powershell
ipconfig
```
Cherche `IPv4 Address` sous `Wireless LAN adapter Wi-Fi` (ex: `192.168.1.50`)

**Modifier l'URL de l'API:**
Édite `src/config/api.ts`:
```typescript
export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.50:3000', // <- TON IP ICI
  ...
```

**IMPORTANT:** Le téléphone et le PC doivent être sur le même réseau WiFi.

### Erreur: "Failed to fetch" / Status 0

**Cause:** Serveur non démarré ou mauvaise URL.

**Solutions:**
1. Vérifie que le serveur tourne: `cd server && npm start`
2. Teste manuellement: `curl http://localhost:3000/api/health`
3. Vérifie que le PORT est bien 3000 dans `server/.env`

### Erreur: Connection refused / ECONNREFUSED

**Cause:** Aucun serveur n'écoute sur le port 3000.

**Solutions:**
1. Démarre le serveur: `cd server && npm start`
2. Vérifie qu'aucun autre process n'utilise le port 3000:
   ```powershell
   netstat -ano | findstr :3000
   ```

### L'historique reste vide même après sauvegarde

**Vérifications:**
1. Regarde les logs `[API]` dans Metro bundler
2. Si tu vois `[API] History items count: 0`:
   - Les données ne sont pas sauvegardées
   - Vérifie MongoDB Compass → collection `histories`
3. Si tu vois `[API] History save status: 201`:
   - La sauvegarde a réussi
   - Recharge Home (retour arrière puis revenir)
   - Vérifie `historyVersion` incrémente bien

### Erreur: "Cannot read property '_id' of undefined"

**Cause:** Le format de la réponse API ne correspond pas au type attendu.

**Solution:**
1. Vérifie la réponse brute de l'API:
   ```powershell
   curl http://localhost:3000/api/history
   ```
2. Compare avec le type `ApiHistoryItem` dans `home.tsx`

## 🚀 Tests end-to-end

### Test complet du flow:

1. **Démarrer le serveur**
   ```powershell
   cd server
   npm start
   ```

2. **Démarrer l'app**
   ```powershell
   cd ..
   npx expo start
   ```

3. **Dans l'app:**
   - Connexion avec PIN (1234 par défaut ou ton PIN serveur)
   - Aller sur Home
   - Vérifier que les logs `[API]` apparaissent dans Metro
   - Ouvrir RoutePlanner
   - Sauvegarder un trajet
   - Revenir sur Home
   - L'historique doit s'afficher

4. **Vérifier dans Compass:**
   - DB `yangoo` → collection `histories`
   - Tu dois voir le trajet ajouté

## 📱 Configuration pour appareil physique

Si tu veux tester sur ton téléphone:

1. **Trouve ton IP locale:**
   ```powershell
   ipconfig
   ```
   Note l'adresse IPv4 (ex: 192.168.1.50)

2. **Édite `src/config/api.ts`:**
   ```typescript
   export const API_CONFIG = {
     BASE_URL: 'http://192.168.1.50:3000', // <- TON IP
     ...
   ```

3. **Redémarre Expo:**
   ```powershell
   # Arrête Metro (Ctrl+C)
   npx expo start --clear
   ```

4. **Assure-toi:**
   - Le téléphone et le PC sont sur le même WiFi
   - Le pare-feu Windows autorise le port 3000
   - Le serveur tourne bien sur `0.0.0.0:3000` (pas seulement `localhost`)

5. **Pare-feu (si bloqué):**
   ```powershell
   # Autoriser le port 3000 (en tant qu'admin)
   New-NetFirewallRule -DisplayName "Node Server 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
   ```

## 🔑 Résumé des URLs

- **Serveur:** `http://localhost:3000` (émulateur) ou `http://<TON_IP>:3000` (device)
- **Health:** `/api/health`
- **Profile:** `/api/profile` (GET, PUT)
- **History:** `/api/history` (GET, POST)
- **Routes:** `/api/routes` (GET, POST, DELETE)

## 💡 Commandes utiles

**Redémarrer tout proprement:**
```powershell
# Terminal 1 - Serveur
cd server
npm start

# Terminal 2 - App
npx expo start --clear
```

**Vider complètement MongoDB (ATTENTION: efface tout!):**
```javascript
// Dans MongoDB Compass, shell (mongosh):
use yangoo
db.histories.deleteMany({})
db.routes.deleteMany({})
db.profiles.deleteMany({})
```

**Voir les logs en temps réel:**
```powershell
# Dans Metro bundler, active les logs
# Ou ouvre React Native Debugger
```

## ✅ Si tout fonctionne

Tu devrais voir:
1. ✅ Serveur démarre sans erreur
2. ✅ App se connecte (logs `[API]` visibles)
3. ✅ Sauvegarde d'un trajet → données dans MongoDB
4. ✅ Retour sur Home → historique visible
5. ✅ PIN personnalisé fonctionne (si défini)

---

**Si le problème persiste après ces vérifications, partage:**
- Les logs Metro bundler (filtrer sur `[API]`)
- Les logs du serveur
- Ton environnement (émulateur ou device physique)
