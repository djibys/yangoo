# 🚀 Démarrage Rapide - Serveur Yangoo

## ⚡ En 3 commandes

```powershell
# 1. Installer les dépendances
npm install

# 2. Peupler la base avec des données de test
npm run seed

# 3. Démarrer le serveur
npm start
```

✅ Le serveur tourne maintenant sur `http://localhost:3000`

## 🧪 Tester que tout fonctionne

```powershell
.\test-endpoints.ps1
```

Tous les tests doivent passer ✅

## 📱 Configuration pour device physique

Si tu testes l'app sur un téléphone:

1. **Trouve ton IP locale:**
   ```powershell
   ipconfig
   ```
   Cherche `IPv4 Address` (ex: 192.168.1.175)

2. **Le serveur écoute déjà sur toutes les interfaces** (0.0.0.0)
   - Rien à changer côté serveur ✅

3. **Modifie l'app** (dans `../src/config/api.ts`):
   ```typescript
   BASE_URL: 'http://192.168.1.175:3000'
   ```

4. **Autorise le pare-feu Windows:**
   ```powershell
   New-NetFirewallRule -DisplayName "Yangoo API" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
   ```

## 🔧 Commandes utiles

| Commande | Usage |
|----------|-------|
| `npm start` | Démarrer le serveur |
| `npm run dev` | Démarrer avec auto-reload |
| `npm run seed` | Ajouter des données de test |
| `.\test-endpoints.ps1` | Tester tous les endpoints |

## 📊 Données créées par le seed

- **Profil:** Utilisateur Test (PIN: 1234)
- **Historique:** 4 trajets récents
- **Routes:** 4 itinéraires sauvegardés

⚠️ Le seed **supprime** toutes les données existantes.

## 🛑 Problèmes courants

### MongoDB n'est pas démarré

```powershell
# Vérifier
Get-Service -Name MongoDB

# Démarrer
Start-Service -Name MongoDB
```

### Port 3000 déjà utilisé

**Option 1:** Changer le port dans `.env`:
```env
PORT=3001
```

**Option 2:** Arrêter le processus qui utilise le port:
```powershell
# Trouver le PID
netstat -ano | findstr :3000

# Tuer le processus (remplace <PID>)
taskkill /PID <PID> /F
```

### Erreur "Cannot find module"

```powershell
# Réinstaller les dépendances
rm -r node_modules
npm install
```

## 📚 Plus d'infos

- **Documentation complète:** `README.md`
- **Diagnostic app:** `../DIAGNOSTIC_API.md`
- **Configuration:** `.env`

---

**Prêt ?** Lance `npm start` et teste avec `.\test-endpoints.ps1` 🚀
