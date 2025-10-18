# Yangoo – Synthèse du projet et explication claire

Dernière mise à jour: 2025-10-13

## 1. Aperçu général

Application React Native (Expo) simulant une expérience de type ride-hailing avec:
- Écran d’accueil `Home` avec AppBar, menu burger, barre de recherche, cartes, bannières et historique.
- Écran `PositionScreen` affichant la position actuelle (suivie en temps réel) et une carte avec un pointeur rouge.
- Écran `RoutePlannerScreen` permettant de planifier un trajet (départ/arrivée), tracer un itinéraire simplifié, centrer sur la position et sauvegarder l’historique.
- Écran `ProfileScreen` (édition de profil) et `NoInternetScreen` (état hors-ligne).
- Authentification simple via `PinLogin` après le `Splash`.
- Thème clair/sombre basique et AppBar personnalisée.

Navigation: pas de React Navigation. Un routeur minimal est géré dans `App.tsx` avec `setRoute()`.

## 2. Arborescence principale

- `App.tsx`: point d’entrée React, mini-routeur, gestion auth et réseau.
- `index.ts`: enregistrement racine Expo.
- `src/components/`
  - `home.tsx`: écran d’accueil (AppBar, MenuBurger, recherche, cartes, historique, bannières).
  - `BannerCard.tsx`: carte de bannière.
  - `MapPreview.tsx`: carte non interactive d’aperçu (`react-native-maps`).
  - `PinLogin.tsx`, `Splash.tsx`.
- `src/screens/`
  - `PositionScreen.tsx`: localisation temps réel + autorotation d’écran.
  - `RoutePlannerScreen.tsx`: planificateur de trajets.
  - `ProfileScreen.tsx`, `NoInternetScreen.tsx`.
- `src/navigations/`
  - `AppBar.tsx`: barre supérieure (logo, menu, icône déconnexion possible).
  - `MenuBurger.tsx`: menu latéral avec options et déconnexion.
- `src/styles/`: styles centralisés (`homeStyles.ts`, `appBarStyles.ts`, `menuStyles.ts`, `theme.ts`).
- `src/data/`: données mock et APIs locales (`historiqueData.ts`, `carteData.ts`, `profileData.ts`, `authData.ts`, ...).
- `app.json`: configuration Expo (orientation etc.).

## 3. Logique d’amorçage et de navigation — `App.tsx`

- États clés:
  - `showSplash`: affichage initial du splash.
  - `isAuthenticated`: statut PIN (affiche `PinLogin` si false, sinon l’app principale).
  - `route`: mini-routeur: `'home' | 'profile' | 'position' | 'routePlanner'`.
  - `isDark`: bascule de thème.
  - `profile`: données utilisateur.
  - `isOnline`: état réseau via `expo-network` (affiche `NoInternetScreen` si hors ligne).
  - `routePlannerToText`: valeur pour pré-remplir le champ "Arrivée" dans `RoutePlannerScreen`.
- Flux:
  1) Splash → 2) Vérif réseau → 3) `PinLogin` → 4) écrans de l’app selon `route`.
- Logout:
  - La fonction `onLogout={() => { setIsAuthenticated(false); setRoute('home'); }}` est transmise à `Home` et `PositionScreen` (via MenuBurger) pour revenir à `PinLogin`.
- Recherche vers planificateur:
  - `Home` appelle `onSearchDestination(text)`, `App` enregistre `text` dans `routePlannerToText` et route vers `'routePlanner'`.
  - `RoutePlannerScreen` reçoit `initialToText` et initialise son champ d’arrivée `toText`.

## 4. AppBar et Menu Burger

- `src/navigations/AppBar.tsx`:
  - Logo (image `assets/yango.jpg`).
  - Bouton menu ☰ (ouvre `MenuBurger`).
  - Icône déconnexion 🔓 optionnelle (désactivée pour `Home`, déplacée dans le menu burger; `PositionScreen` n’affiche que le menu).
- `src/navigations/MenuBurger.tsx`:
  - Affiche profil (image, nom, téléphone) et des éléments de menu depuis `menuData`.
  - Élement "Paramètres" contient un `Switch` pour basculer thème.
  - Élément spécial "Déconnexion" (icône 🔓) déclenchant `onLogout`.

## 5. Écran Home — `src/components/home.tsx`

- AppBar en haut.
- Barre de recherche:
  - `searchText` contrôlé.
  - Entrée ou bouton flèche → `onSearchDestination(searchText.trim())` (remonte jusqu’à `App.tsx` qui ouvre `RoutePlanner`).
- Bouton "Votre position": ouvre un bottom sheet position local (aperçu non interactif via `MapPreview`).
- Menu Burger:
  - Reçoit `onLogout` pour déconnexion.
- Sections affichées:
  - Cartes (`carteHome`) et bannières (`photoData`).
  - Historique (top 3 entrées de `historiqueData`).

Styles clés `homeStyles.ts`:
- `container.paddingTop` gère l’espace sous l’AppBar fixe.
- `positionButton` regroupe flèche et texte.
- `searchBarContainer` pour la recherche.

## 6. MapPreview — `src/components/MapPreview.tsx`

- Basé sur `react-native-maps` / provider Google.
- Props:
  - `region` (obligatoire), `fromCoord`, `toCoord`, `height`, `routeCoords`, `trackCoords`.
  - `showCenterMarker`, `centerMarkerColor` pour afficher un marqueur centré (pointeur rouge de la position actuelle).
- Non interactif (`pointerEvents="none"`) pour un aperçu propre.

## 7. PositionScreen — `src/screens/PositionScreen.tsx`

- Récupère la localisation via `expo-location` et demande permission.
- Gère `watchPositionAsync` pour mettre à jour la `region` en temps réel.
- Affiche un `MapPreview` avec `showCenterMarker` rouge.
- Autorotation par écran grâce à `expo-screen-orientation`:
  - Verrouille `ALL_BUT_UPSIDE_DOWN` (ou `ALL` en fallback) à l’entrée.
  - `unlockAsync()` à la sortie.
- AppBar + MenuBurger local pour accéder à la déconnexion.

## 8. RoutePlannerScreen — `src/screens/RoutePlannerScreen.tsx`

- États principaux: `fromText`, `toText`, `fromCoord`, `toCoord`, `currentCoord`, `trackCoords`, `routeCoords`.
- Au montage:
  - Demande permission localisation; définit `region` et `currentCoord`.
  - Démarre le tracking (mise à jour et trace du déplacement dans `trackCoords`).
- Recherche d’itinéraire (`handleSearch`):
  - Géocode `fromText` et `toText` via `expo-location.geocodeAsync`.
  - Trace une `Polyline` simple entre les 2 points.
  - Calcule une `region` centrée englobant départ/arrivée.
- Sauvegarde (`handleSaveRoute`):
  - Ajoute dans `carteData` via `addSavedRoute`.
  - Ajoute dans l’historique via `addHistoriqueItem(to, from, '—')` pour affichage dans `Home`.
- UI:
  - Carte large via `MapPreview` (affiche route + trace de déplacement).
  - Bouton "🎯" pour recadrer sur `currentCoord`.

## 9. Données et persistance locale

- `src/data/historiqueData.ts`:
  - Tableau `historiqueData` utilisé par `Home`.
  - `addHistoriqueItem(adresse, ville, temps)` insère en tête et gère un ID auto.
- `src/data/carteData.ts`:
  - `carteHome`, `photoData` et gestion simple des trajets sauvegardés (`addSavedRoute`, `savedRoutes`).
- `src/data/profileData.ts`:
  - `defaultProfile`, type `UserProfile`.
- NB: Tout est mémoire (pas de stockage persistant ni backend).

## 10. Styles et thème

- Styles modulaires: `homeStyles.ts`, `appBarStyles.ts`, `menuStyles.ts`.
- Thème sombre rudimentaire géré côté `Home`/`MenuBurger`.

## 11. Gestion réseau et Splash

- `NoInternetScreen.tsx`: propose un retry `onRetry` passé par `App.tsx`.
- `Splash.tsx`: écran d’accueil provisoire pendant amorçage.

## 12. Déconnexion

- Accessible via MenuBurger dans `Home` et `PositionScreen`.
- `onLogout` redescend depuis `App.tsx` et:
  - remet `isAuthenticated` à false,
  - route vers `home` (puis `PinLogin`).

## 13. Orientation

- Globale: `app.json` → `orientation: "default"` (portrait et paysage autorisés).
- Par écran: `PositionScreen` force rotation à l’entrée, restau à la sortie.

## 14. Dépendances et versions

- Expo SDK 54: `expo@54.0.13`.
- `react@19.1.0`, `react-native@0.81.4`.
- Modules Expo utilisés:
  - `expo-location`, `expo-network`, `expo-screen-orientation`, `expo-status-bar`, `expo-system-ui`.
- Carte: `react-native-maps@1.20.1`.
- Safe Area: `react-native-safe-area-context`.
- TypeScript: `~5.9.2`.

## 15. Points d’extension/évolutions

- Remplacer le mini-routeur par `@react-navigation/native`.
- Persister l’historique et les trajets (AsyncStorage/SQLite ou backend).
- Géocodage/itinéraire réels via API carto (Google Maps, Mapbox, OpenRouteService).
- Sécurité et session: gestion de token, authentification réelle.
- Tests (unitaires et e2e), lint et CI.

## 16. Guide d’export en PDF

Méthode 1 (rapide depuis l’IDE):
1. Ouvrir `docs/Project_Synthesis.md`.
2. "Print" / "Export as PDF" (selon l’éditeur). Sous VS Code, installer une extension Markdown PDF (ex. "Markdown PDF") puis: Clic droit → "Markdown PDF: Export (pdf)".

Méthode 2 (via navigateur):
1. Utiliser un preview Markdown (extension VS Code ou site local) et faire Imprimer → Destination: Enregistrer au format PDF.

Contenu recommandé pour le PDF: ce fichier.

---

Cette synthèse couvre l’architecture, les flux principaux (auth, navigation, recherche→RoutePlanner, déconnexion), la gestion de la localisation/rotation, l’historique, et les dépendances. Pour plus de détails sur une section, préciser le fichier concerné et la partie du code à approfondir.
