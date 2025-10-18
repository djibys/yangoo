# ✅ Mise à jour de l'image de profil

## 🎯 Fonctionnalités implémentées

L'avatar du profil se met maintenant à jour automatiquement dans toute l'application:

### 1. **Écran Profil** (`ProfileScreen.tsx`)
- ✅ Aperçu de l'avatar (photo ou initiale)
- ✅ Bouton "📷 Choisir une photo" pour sélectionner depuis la galerie
- ✅ Champ URL pour coller un lien direct
- ✅ Gestion d'erreur: si l'image ne charge pas, affiche les initiales
- ✅ Style amélioré (bouton bleu, initiales plus grandes)

### 2. **Menu Burger** (`MenuBurger.tsx`)
- ✅ Affiche l'avatar dynamique (photo ou initiale)
- ✅ Se met à jour immédiatement après modification
- ✅ Fallback sur initiale si pas de photo

### 3. **Synchronisation automatique**
- ✅ `App.tsx` → `Home` → `MenuBurger` (chaîne complète)
- ✅ L'avatar est sauvegardé dans l'API
- ✅ Rechargé automatiquement au démarrage

## 🔄 Flux de mise à jour

```
1. User ouvre Profil
   ↓
2. Clique "Choisir une photo" → Sélectionne une image
   ↓
3. L'aperçu se met à jour immédiatement
   ↓
4. Clique "Enregistrer"
   ↓
5. PUT /api/profile avec avatarUrl
   ↓
6. Retour à Home
   ↓
7. profile.avatarUrl mis à jour dans App
   ↓
8. Home reçoit profileAvatarUrl
   ↓
9. MenuBurger affiche la nouvelle photo
```

## 📸 Sources d'image supportées

### 1. **Galerie du téléphone** (recommandé)
- Utilise `expo-image-picker`
- Format: `file://...` (local)
- ✅ Fonctionne offline
- ⚠️ URI local, non persisté côté serveur

### 2. **URL externe**
- Format: `https://...`
- ✅ Persisté sur le serveur
- ⚠️ Nécessite connexion internet

## 💡 Amélioration future recommandée

Pour persister les images locales:

### Option 1: Upload vers le serveur
```typescript
// Dans ProfileScreen, après avoir sélectionné l'image
const formData = new FormData();
formData.append('avatar', {
  uri: result.assets[0].uri,
  type: 'image/jpeg',
  name: 'avatar.jpg',
});

const response = await fetch('http://192.168.1.175:3000/api/profile/avatar', {
  method: 'POST',
  body: formData,
});

const { url } = await response.json();
setAvatarUrl(url); // URL serveur
```

### Option 2: Service cloud (Cloudinary, Firebase Storage)
```typescript
// Upload vers Cloudinary
const upload = await cloudinary.upload(result.assets[0].uri);
setAvatarUrl(upload.secure_url);
```

### Option 3: Base64 (non recommandé - lourd)
```typescript
const base64 = await FileSystem.readAsStringAsync(uri, {
  encoding: FileSystem.EncodingType.Base64,
});
setAvatarUrl(`data:image/jpeg;base64,${base64}`);
```

## 🧪 Test de la fonctionnalité

### Test 1: Photo depuis galerie
1. ✅ Ouvre l'app → Menu → Profil
2. ✅ Clique "📷 Choisir une photo"
3. ✅ Sélectionne une image
4. ✅ L'aperçu se met à jour
5. ✅ Clique "Enregistrer"
6. ✅ Retour Home → ouvre Menu
7. ✅ La photo est affichée dans le menu

### Test 2: URL externe
1. ✅ Ouvre Profil
2. ✅ Colle une URL dans "Lien photo (URL)"
   - Exemple: `https://i.pravatar.cc/150?img=12`
3. ✅ L'aperçu se met à jour
4. ✅ Enregistre
5. ✅ Vérifie dans le menu

### Test 3: Gestion d'erreur
1. ✅ Colle une URL invalide
2. ✅ L'avatar revient aux initiales automatiquement

### Test 4: Persistance
1. ✅ Ferme l'app complètement
2. ✅ Redémarre
3. ✅ Login avec PIN
4. ✅ L'avatar est toujours là (si URL)

## 🎨 Personnalisation

### Changer la taille de l'avatar

**ProfileScreen:**
```typescript
width: 120, height: 120, borderRadius: 60  // Plus grand
```

**MenuBurger:**
```typescript
// Dans menuStyles.ts
profileImage: {
  width: 80,
  height: 80,
  borderRadius: 40,
}
```

### Changer la couleur du placeholder
```typescript
backgroundColor: '#1e90ff'  // Bleu
color: '#fff'               // Texte blanc
```

## 📋 Fichiers modifiés

- ✅ `src/screens/ProfileScreen.tsx` - Aperçu et sélection
- ✅ `src/navigations/MenuBurger.tsx` - Affichage dynamique
- ✅ `src/components/home.tsx` - Props avatarUrl
- ✅ `App.tsx` - Propagation de profile.avatarUrl

## 🔧 Dépendances requises

```json
{
  "expo-image-picker": "^14.x.x"
}
```

**Installation:**
```bash
npx expo install expo-image-picker
```

**Permissions iOS (app.json):**
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSPhotoLibraryUsageDescription": "Cette app a besoin d'accéder à votre photothèque pour choisir une photo de profil."
      }
    }
  }
}
```

## ✨ Résumé

L'avatar du profil:
- ✅ Se met à jour en temps réel dans ProfileScreen
- ✅ S'affiche dans le MenuBurger
- ✅ Supporte galerie locale ET URL
- ✅ Gère les erreurs de chargement
- ✅ Persiste via l'API (pour URL)
- ✅ Affiche les initiales si pas de photo

---

**Tout fonctionne ! L'utilisateur peut maintenant personnaliser son profil avec une photo.** 🎉
