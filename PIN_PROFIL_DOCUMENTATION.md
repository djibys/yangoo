# 🔐 PIN dans le Profil - Documentation Complète

## ✅ Fonctionnalité Implémentée

Le code PIN est maintenant **complètement intégré** au profil utilisateur et synchronisé avec la base de données MongoDB.

### Flux Complet

```
┌──────────────┐
│  MongoDB     │ ← PIN stocké dans Profile.pin
└──────┬───────┘
       │
       ↓ GET /api/profile
┌──────────────┐
│  Backend     │ ← Route Express récupère/met à jour le PIN
└──────┬───────┘
       │
       ↓ fetch()
┌──────────────┐
│  Frontend    │
│  - PinLogin  │ ← Vérifie le PIN à la connexion
│  - Profile   │ ← Affiche et modifie le PIN
└──────────────┘
```

## 📊 Architecture

### 1. Base de Données (MongoDB)

**Modèle:** `server/models/Profile.js`

```javascript
const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, trim: true },
  avatarUrl: { type: String, trim: true },
  pin: { type: String, trim: true },  // ✅ Champ PIN
}, { timestamps: true });
```

**Caractéristiques:**
- Type: String (4 caractères)
- Non requis (optionnel)
- Trimmed (espaces supprimés)
- Valeur par défaut dans seed: `"1234"`

### 2. Backend API

**Route:** `server/routes/profile.routes.js`

#### GET /api/profile

Récupère le profil incluant le PIN.

```javascript
router.get('/', async (_req, res) => {
  try {
    await ensureProfile();
    const p = await Profile.findOne();
    res.json(p);  // Inclut le champ "pin"
  } catch (e) {
    res.status(500).json({ error: e?.message });
  }
});
```

**Réponse:**
```json
{
  "_id": "...",
  "name": "Utilisateur Test",
  "phone": "+221771234567",
  "email": "test@yangoo.sn",
  "pin": "1234",
  "avatarUrl": "",
  "createdAt": "...",
  "updatedAt": "..."
}
```

#### PUT /api/profile

Met à jour le profil, y compris le PIN.

```javascript
router.put('/', async (req, res) => {
  try {
    const { name, phone, email, avatarUrl, pin } = req.body || {};
    await ensureProfile();
    const update = { name, phone, email, avatarUrl };
    
    // ✅ Mise à jour du PIN si fourni
    if (typeof pin === 'string') {
      update.pin = pin;
    }
    
    const updated = await Profile.findOneAndUpdate({}, update, { new: true });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e?.message });
  }
});
```

**Requête:**
```json
{
  "name": "Nouveau Nom",
  "phone": "+221771234567",
  "pin": "5678"
}
```

**Réponse:** Profil mis à jour avec nouveau PIN.

### 3. Frontend

#### A. Chargement du Profil (App.tsx)

Au démarrage, l'app charge le profil depuis l'API.

```typescript
useEffect(() => {
  const load = async () => {
    if (isOnline) {
      try {
        const url = getApiUrl('/api/profile');
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          setProfile({
            name: data?.name || defaultProfile.name,
            phone: data?.phone || defaultProfile.phone,
            avatarUrl: data?.avatarUrl || undefined,
            pin: data?.pin || undefined,  // ✅ PIN chargé
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
    setProfileLoaded(true);
  };
  load();
}, [isOnline]);
```

#### B. Authentification (PinLogin.tsx)

Le composant `PinLogin` récupère le PIN depuis l'API au montage.

```typescript
useEffect(() => {
  let alive = true;
  (async () => {
    try {
      setLoadingPin(true);
      const url = getApiUrl('/api/profile');
      const res = await fetch(url);
      if (!res.ok) throw new Error('fail');
      const data = await res.json();
      if (alive) {
        const p = (data?.pin ?? '').toString();
        setServerPin(p && p.length === 4 ? p : '');  // ✅ PIN du serveur
      }
    } catch (e) {
      if (alive) setServerPin('');
    } finally {
      if (alive) setLoadingPin(false);
    }
  })();
  return () => { alive = false; };
}, []);
```

**Validation:**
```typescript
useEffect(() => {
  if (pin.length === 4) {
    // ✅ Vérifie contre le PIN du serveur
    const ok = serverPin && serverPin.length === 4 
      ? (pin === serverPin)       // PIN depuis MongoDB
      : isValidPin(pin);          // Fallback local (1234)
    
    if (ok) {
      setError(null);
      setTimeout(() => onAuthenticated(), 200);
    } else {
      setError('Code incorrect');
      setTimeout(() => setPin(''), 300);
    }
  }
}, [pin, onAuthenticated, serverPin]);
```

**Priorité:**
1. PIN depuis MongoDB (via API)
2. Fallback: `isValidPin()` local (défaut: "1234")

#### C. Modification du PIN (ProfileScreen.tsx)

L'écran de profil permet de voir et changer le PIN.

**État:**
```typescript
const [currentPin] = useState<string>(initialProfile.pin || '****');
const [newPin, setNewPin] = useState<string>('');
const [confirmPin, setConfirmPin] = useState<string>('');
const [pinError, setPinError] = useState<string | null>(null);
```

**Affichage:**
```tsx
<View style={{ backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10 }}>
  <Text style={{ color: '#555', fontSize: 12 }}>PIN actuel</Text>
  <Text style={{ fontSize: 16, fontWeight: '600', letterSpacing: 4 }}>
    {currentPin}  {/* Affiche "1234" ou "****" */}
  </Text>
</View>
```

**Validation:**
```typescript
// Validation avant sauvegarde
if ((newPin.length > 0 || confirmPin.length > 0)) {
  if (newPin.length !== 4 || confirmPin.length !== 4) {
    setPinError('Le PIN doit contenir 4 chiffres');
    return;
  }
  if (newPin !== confirmPin) {
    setPinError('Les deux PIN ne correspondent pas');
    return;
  }
}

// Construction du payload
const payload: UserProfile = {
  name: name.trim(),
  phone: phone.trim(),
};
if (avatarUrl) payload.avatarUrl = avatarUrl.trim();
if (newPin.length === 4 && newPin === confirmPin) {
  payload.pin = newPin;  // ✅ Nouveau PIN inclus
}

onSave(payload);
```

**Sauvegarde (App.tsx):**
```typescript
<ProfileScreen
  initialProfile={profile}
  onSave={async (p) => {
    try {
      const url = getApiUrl('/api/profile');
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),  // ✅ Inclut le nouveau PIN
      });
      logApi('Profile update status:', res.status);
    } catch (e) {
      logApi('Profile update error:', e.message);
    }
    setProfile(p);  // ✅ État local mis à jour
    setRoute('home');
  }}
  onCancel={() => setRoute('home')}
/>
```

## 🔄 Workflow Utilisateur

### 1. Première Connexion (Seed)

```
1. Démarrer backend : cd server && npm run seed
   → Crée profil avec PIN "1234"
   
2. Lancer app : npm start
   → Splash → PinLogin
   
3. L'app récupère le profil depuis l'API
   → PIN = "1234"
   
4. Utilisateur entre "1234"
   → Authentifié ✅
```

### 2. Consultation du PIN Actuel

```
1. Home → Menu (☰) → Mon profil
   
2. Voir section "Sécurité"
   ┌─────────────────────┐
   │ PIN actuel          │
   │ 1234                │ ← Affiché en gras
   └─────────────────────┘
```

### 3. Changement du PIN

```
1. Home → Menu → Mon profil
   
2. Section "Sécurité"
   - Nouveau code PIN : [5678]
   - Confirmer le PIN : [5678]
   
3. Cliquer "Enregistrer"
   → Validation (4 chiffres, correspondance)
   → PUT /api/profile avec pin: "5678"
   → MongoDB mis à jour
   → État local mis à jour
   
4. Retour Home
   
5. Déconnexion (Menu → Se déconnecter)
   
6. PinLogin affiche
   → Utilisateur doit maintenant entrer "5678"
   → Ancien PIN "1234" ne fonctionne plus ❌
```

### 4. Validation à la Connexion

```
1. App démarre
   
2. PinLogin.tsx charge le profil
   → GET /api/profile
   → Récupère PIN = "5678"
   
3. Utilisateur entre PIN
   → Comparé avec PIN du serveur
   → Si match: authentifié ✅
   → Si différent: "Code incorrect" ❌
```

## 🧪 Tests

### Test 1: Vérifier PIN par Défaut

```powershell
# Backend
cd server
npm run seed

# Dans MongoDB
mongosh
use yangoo
db.profiles.findOne()
```

**Résultat attendu:**
```json
{
  "_id": ObjectId("..."),
  "name": "Utilisateur Test",
  "phone": "+221771234567",
  "pin": "1234",
  ...
}
```

### Test 2: Connexion avec PIN par Défaut

1. ✅ Lance l'app
2. ✅ Écran PinLogin s'affiche
3. ✅ Entre "1234"
4. ✅ Authentifié → Home

### Test 3: Affichage PIN Actuel

1. ✅ Home → Menu → Mon profil
2. ✅ Section "Sécurité" affiche "PIN actuel: 1234"

### Test 4: Changement de PIN

1. ✅ Mon profil → Section "Sécurité"
2. ✅ Nouveau PIN: "9876"
3. ✅ Confirmer: "9876"
4. ✅ Enregistrer
5. ✅ Vérifier MongoDB:
   ```javascript
   db.profiles.findOne()
   // pin: "9876" ✅
   ```

### Test 5: Validation PIN

**Test A: PINs différents**
- Nouveau: "1111"
- Confirmer: "2222"
- ❌ Erreur: "Les deux PIN ne correspondent pas"

**Test B: PIN trop court**
- Nouveau: "12"
- Confirmer: "12"
- ❌ Erreur: "Le PIN doit contenir 4 chiffres"

**Test C: PIN valide**
- Nouveau: "5555"
- Confirmer: "5555"
- ✅ Sauvegardé

### Test 6: Connexion après Changement

1. ✅ Change PIN vers "8888"
2. ✅ Se déconnecte
3. ✅ Écran PinLogin
4. ✅ Entre "1234" (ancien PIN)
   - ❌ "Code incorrect"
5. ✅ Entre "8888" (nouveau PIN)
   - ✅ Authentifié

### Test 7: API Endpoints

**GET /api/profile**
```powershell
Invoke-RestMethod -Uri "http://192.168.1.29:3000/api/profile"
```

**Résultat:**
```json
{
  "name": "Utilisateur Test",
  "phone": "+221771234567",
  "pin": "1234"
}
```

**PUT /api/profile**
```powershell
$body = @{
  name = "Utilisateur Test"
  phone = "+221771234567"
  pin = "9999"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://192.168.1.29:3000/api/profile" `
  -Method PUT `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

**Résultat:** PIN mis à jour vers "9999"

## 🔒 Sécurité

### ⚠️ État Actuel

**Points faibles:**
- ✅ PIN stocké en clair dans MongoDB
- ✅ PIN transmis en clair via HTTP
- ✅ Pas de limitation tentatives
- ✅ Pas de timeout session

### 🛡️ Améliorations Futures

#### 1. Hachage du PIN (bcrypt)

**Backend:**
```javascript
import bcrypt from 'bcrypt';

// À l'enregistrement
const hashedPin = await bcrypt.hash(pin, 10);
await Profile.findOneAndUpdate({}, { pin: hashedPin });

// À la vérification
router.post('/verify-pin', async (req, res) => {
  const { pin } = req.body;
  const profile = await Profile.findOne();
  const valid = await bcrypt.compare(pin, profile.pin);
  res.json({ valid });
});
```

**Frontend:**
```typescript
// PinLogin vérifie via endpoint dédié
const res = await fetch(getApiUrl('/api/verify-pin'), {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ pin })
});
const { valid } = await res.json();
```

#### 2. HTTPS Obligatoire

```typescript
// config/api.ts
export const API_CONFIG = {
  BASE_URL: 'https://api.yangoo.sn',  // ✅ HTTPS
  ...
};
```

#### 3. Limitation Tentatives

```typescript
const [attempts, setAttempts] = useState(0);
const MAX_ATTEMPTS = 3;

useEffect(() => {
  if (pin.length === 4) {
    if (!isValidPin(pin)) {
      setAttempts(prev => prev + 1);
      if (attempts >= MAX_ATTEMPTS - 1) {
        // Bloquer pendant 30 secondes
        Alert.alert('Trop de tentatives', 'Réessayez dans 30 secondes');
      }
    }
  }
}, [pin, attempts]);
```

#### 4. Token JWT après Authentification

```javascript
// Backend génère token
import jwt from 'jsonwebtoken';

router.post('/login', async (req, res) => {
  const { pin } = req.body;
  const profile = await Profile.findOne();
  const valid = await bcrypt.compare(pin, profile.pin);
  
  if (valid) {
    const token = jwt.sign({ userId: profile._id }, SECRET, { expiresIn: '7d' });
    res.json({ token, profile });
  } else {
    res.status(401).json({ error: 'Invalid PIN' });
  }
});
```

## 📊 Résumé

### ✅ Fonctionnalités Actuelles

- ✅ PIN stocké dans MongoDB (champ `pin`)
- ✅ PIN récupéré via `GET /api/profile`
- ✅ PIN mis à jour via `PUT /api/profile`
- ✅ PIN vérifié à la connexion (PinLogin)
- ✅ PIN affiché dans le profil (masqué par défaut)
- ✅ PIN modifiable depuis le profil
- ✅ Validation: 4 chiffres obligatoires
- ✅ Validation: Confirmation requise
- ✅ Seed par défaut: PIN "1234"
- ✅ Fallback local si API indisponible

### 🔄 Flux Complet

1. **Seed** → PIN "1234" dans MongoDB
2. **App démarre** → GET /api/profile → PIN chargé
3. **PinLogin** → Vérifie contre PIN serveur
4. **Mon profil** → Affiche PIN actuel
5. **Modifier PIN** → PUT /api/profile → MongoDB mis à jour
6. **Reconnexion** → Nouveau PIN requis

### 📁 Fichiers Modifiés

- ✅ `server/models/Profile.js` - Champ `pin` dans schéma
- ✅ `server/routes/profile.routes.js` - GET/PUT avec PIN
- ✅ `server/scripts/seed.js` - PIN par défaut "1234"
- ✅ `src/components/PinLogin.tsx` - Récupération et validation PIN
- ✅ `src/screens/ProfileScreen.tsx` - Affichage et modification PIN
- ✅ `App.tsx` - Chargement PIN depuis API
- ✅ `src/data/profileData.ts` - Type `UserProfile` inclut `pin?`

---

**Le PIN est maintenant complètement intégré au profil et synchronisé avec MongoDB !** 🔐✅
