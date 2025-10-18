import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeStyles } from '../styles/homeStyles';
import { carteHome } from '../data/carteData';
import AppBar from '../navigations/AppBar';
import MenuBurger from '../navigations/MenuBurger';
import AddressAutocomplete, { AddressSuggestion } from './AddressAutocomplete';
// Remplacement de la source locale d'historique par l'API
import { photoData } from '../data/photoData';
import { BannerCard } from './BannerCard';
import MapPreview from './MapPreview';
import type { Region } from 'react-native-maps';
import { getApiUrl, logApi } from '../config/api';

// Écran d'accueil: présente les cartes, l'historique, les bannières
// et le bouton "Votre position" qui ouvre une page (si navigation) ou un bottom sheet (fallback)
type HomeProps = {
  navigation?: any;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenProfile?: () => void;
  profileName?: string;
  profilePhone?: string;
  profileAvatarUrl?: string;
  onLogout?: () => void;
  onSearchDestination?: (text: string) => void;
  historyVersion?: number; // déclenche un refetch quand un trajet est ajouté
};

type ApiHistoryItem = {
  _id: string;
  adresse: string;
  ville: string;
  temps?: string;
  createdAt?: string;
};

type ApiSavedRoute = {
  _id: string;
  from: string;
  to: string;
  createdAt?: string;
};


const Home: React.FC<HomeProps> = ({ navigation, isDark = false, onToggleTheme, onOpenProfile, profileName, profilePhone, profileAvatarUrl, onLogout, onSearchDestination, historyVersion }) => {
  // États locaux
  const [searchText, setSearchText] = useState(''); // valeur de la barre de recherche
  const [menuOpen, setMenuOpen] = useState(false); // ouverture du menu burger
  const [positionOpen, setPositionOpen] = useState(false); // ouverture du bottom sheet "Votre position" (fallback)
  const [history, setHistory] = useState<ApiHistoryItem[]>([]);
  const [savedRoutes, setSavedRoutes] = useState<ApiSavedRoute[]>([]);

  const handleCartePress = useCallback((titre: string): void => {
    console.log(`Tu as cliqué sur ${titre}`);
  }, []);

  const handleMenuPress = useCallback((): void => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleLogoPress = useCallback((): void => {
    console.log('Logo cliqué');
  }, []);

  const closeMenu = useCallback((): void => {
    setMenuOpen(false);
  }, []);

  // Au clic sur "Votre position":
  // - si un navigator est présent, on pousse l'écran Position
  // - sinon on ouvre le bottom sheet local
  const openPositionSheet = useCallback((): void => {
    // Toujours ouvrir le bottom sheet local pour garder Home en arrière-plan
    setPositionOpen(true);
  }, []);

  const closePositionSheet = useCallback((): void => {
    setPositionOpen(false);
  }, []);

  // Région par défaut (Dakar) pour l'aperçu de carte du bottom sheet
  const previewRegion: Region = {
    latitude: 14.7167,
    longitude: -17.4677,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  // Charger l'historique depuis l'API (3 derniers)
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const url = getApiUrl('/api/history');
        logApi('Fetching history from', url);
        const res = await fetch(url);
        logApi('History response status:', res.status);
        if (!res.ok) throw new Error('http');
        const items: ApiHistoryItem[] = await res.json();
        logApi('History items count:', items.length);
        if (alive) setHistory(items || []);
      } catch (e: any) {
        logApi('History fetch error:', e.message);
        if (alive) setHistory([]);
      }
    })();
    return () => { alive = false; };
  }, [historyVersion]);

  // Charger les trajets sauvegardés depuis l'API
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const url = getApiUrl('/api/routes');
        logApi('Fetching routes from', url);
        const res = await fetch(url);
        logApi('Routes response status:', res.status);
        if (!res.ok) throw new Error('http');
        const items: ApiSavedRoute[] = await res.json();
        logApi('Routes items count:', items.length);
        if (alive) setSavedRoutes(items || []);
      } catch (e: any) {
        logApi('Routes fetch error:', e.message);
        if (alive) setSavedRoutes([]);
      }
    })();
    return () => { alive = false; };
  }, [historyVersion]);


  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* AppBar transparente */}
      <AppBar onMenuPress={handleMenuPress} onLogoPress={handleLogoPress} />

      <ScrollView
        style={[homeStyles.container, isDark && { backgroundColor: '#0f0f0f' }]}
        contentContainerStyle={{ paddingBottom: 72 }}
      >
        {/* Bouton "Votre position": déclenche la navigation ou le bottom sheet */}
        <View style={{ paddingHorizontal: 10 }}>
          <TouchableOpacity
            onPress={openPositionSheet}
            style={homeStyles.positionButton}
            accessibilityRole="button"
            accessibilityLabel="Ouvrir votre position"
          >
            <Text style={homeStyles.positionButtonText}>Votre position</Text>
            <Text style={homeStyles.positionButtonChevron}>{'\u2794'}</Text>
          </TouchableOpacity>
        </View>

        <View style={homeStyles.groupesWrapper}>
          {/* Groupe 1: 3 petites cartes en colonne (ordre défini) */}
          <View style={homeStyles.groupeContainer}>
            <View style={homeStyles.grille}>
              {([0, 2, 1] as const).map((idx) => (
                <View key={`left-${idx}`} style={homeStyles.carteWrapper}>
                  <TouchableOpacity
                    onPress={() => handleCartePress(carteHome[idx].titre)}
                    accessibilityRole="button"
                    accessibilityLabel={`Ouvrir ${carteHome[idx].titre}`}
                  >
                    <Image
                      source={carteHome[idx].image}
                      style={homeStyles.carteImage}
                      resizeMode="contain"
                    />
                    <Text style={homeStyles.carteTitre}>{carteHome[idx].titre}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {/* Groupe 2: 1 petite puis 1 grande */}
          <View style={homeStyles.groupeContainer}>
            <View style={homeStyles.grille}>
              {[3].map((idx) => (
                <View key={`right-top-${idx}`} style={homeStyles.carteWrapper}>
                  <TouchableOpacity
                    onPress={() => handleCartePress(carteHome[idx].titre)}
                    accessibilityRole="button"
                    accessibilityLabel={`Ouvrir ${carteHome[idx].titre}`}
                  >
                    <Image
                      source={carteHome[idx].image}
                      style={homeStyles.carteImage}
                      resizeMode="contain"
                    />
                    <Text style={homeStyles.carteTitre}>{carteHome[idx].titre}</Text>
                  </TouchableOpacity>
                </View>
              ))}

              {[4].map((idx) => (
                <View key={`right-bottom-${idx}`} style={homeStyles.carteLargeWrapper}>
                  <TouchableOpacity
                    onPress={() => handleCartePress(carteHome[idx].titre)}
                    accessibilityRole="button"
                    accessibilityLabel={`Ouvrir ${carteHome[idx].titre}`}
                  >
                    <Image
                      source={carteHome[idx].image}
                      style={homeStyles.carteLargeImage}
                      resizeMode="contain"
                    />
                    <Text style={homeStyles.carteTitre}>{carteHome[idx].titre}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 10, marginTop: 10, zIndex: 999 }}>
          <View style={homeStyles.searchBarContainer}>
            <Text style={homeStyles.searchIcon}>🚗</Text>
            <View style={{ flex: 1 }}>
              <AddressAutocomplete
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Ou allons nous ?"
                placeholderTextColor="#000"
                countryCode="sn"
                city="Dakar"
                style={{
                  height: 50,
                  borderRadius: 0,
                  borderWidth: 0,
                  backgroundColor: 'transparent',
                  paddingHorizontal: 0,
                }}
                containerStyle={{ zIndex: 1000 }}
                onSelectAddress={(suggestion: AddressSuggestion) => {
                  setSearchText(suggestion.display_name);
                  if (onSearchDestination) {
                    onSearchDestination(suggestion.display_name);
                  } else if (navigation?.navigate) {
                    navigation.navigate('RoutePlanner');
                  }
                }}
                returnKeyType="search"
                onSubmitEditing={() => {
                  const text = searchText.trim();
                  if (!text) return;
                  if (onSearchDestination) {
                    onSearchDestination(text);
                  } else if (navigation?.navigate) {
                    navigation.navigate('RoutePlanner');
                  }
                }}
              />
            </View>
            <TouchableOpacity
              onPress={() => {
                const text = searchText.trim();
                if (!text) return;
                if (onSearchDestination) {
                  onSearchDestination(text);
                } else if (navigation?.navigate) {
                  navigation.navigate('RoutePlanner');
                }
              }}
              accessibilityRole="button"
              accessibilityLabel="Rechercher et ouvrir le planificateur"
            >
              <Text style={homeStyles.searchArrow}>{'→'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Historique (depuis API) */}
        <View style={{ marginHorizontal: 10, marginTop: 16, marginBottom: 8 }}>
          <Text style={homeStyles.locationTitle}>📍 Historique récent</Text>
        </View>
        {history.length === 0 ? (
          <View style={{ marginHorizontal: 10, padding: 20, backgroundColor: '#f9f9f9', borderRadius: 12, marginBottom: 16 }}>
            <Text style={{ textAlign: 'center', color: '#999' }}>Aucun historique pour le moment</Text>
          </View>
        ) : (
          <View style={homeStyles.historiqueSection}>
            {history.slice(0, 3).map((item) => (
              <TouchableOpacity
                key={item._id}
                style={homeStyles.historiqueItem}
                accessibilityRole="button"
                accessibilityLabel={`${item.adresse}, ${item.ville}, ${item.temps ?? '—'}`}
              >
                <View style={homeStyles.historiqueIconContainer}>
                  <Text style={homeStyles.historiqueIcon}>📍</Text>
                </View>
                <View style={homeStyles.historiqueTextContainer}>
                  <Text style={homeStyles.historiqueAdresse}>{item.adresse}</Text>
                  <Text style={homeStyles.historiqueVille}>{item.ville}</Text>
                </View>
                <Text style={homeStyles.historiqueTemps}>{item.temps ?? '—'}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Section Bannières */}
        <View style={homeStyles.bannersSection}>
          {/* Grandes pleine largeur */}
          {photoData.slice(0, 2).map((b) => (
            <BannerCard
              key={b.id}
              image={b.image}
              title={b.titre}
              subtitle={b.sousTitre}
              containerStyle={homeStyles.bannerCardLarge}
              accessibilityLabel={`Bannière: ${b.titre}`}
            />
          ))}

          {/* 3) Rangée scindée: grande à gauche + 2 petites à droite */}
          {(photoData[2] || photoData[3] || photoData[4]) && (
            <View style={homeStyles.bannerRowSplit}>
              {/* Gauche grande */}
              {photoData[2] && (
                <BannerCard
                  key={photoData[2].id}
                  image={photoData[2].image}
                  title={photoData[2].titre}
                  subtitle={photoData[2].sousTitre}
                  containerStyle={homeStyles.bannerCardSplitLeft}
                  accessibilityLabel={`Bannière: ${photoData[2].titre}`}
                />
              )}

              {/* Droite 2 petites empilées */}
              <View style={homeStyles.bannerSplitRight}>
                {photoData.slice(3).map((b) => (
                  <BannerCard
                    key={b.id}
                    image={b.image}
                    title={b.titre}
                    subtitle={b.sousTitre}
                    containerStyle={homeStyles.bannerCardSmall}
                    smallText
                    accessibilityLabel={`Bannière: ${b.titre}`}
                  />
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Menu Burger */}
      <MenuBurger
        isOpen={menuOpen}
        onClose={closeMenu}
        isDark={isDark}
        onToggleTheme={onToggleTheme || (()=>{})}
        onOpenProfile={onOpenProfile}
        profileName={profileName}
        profilePhone={profilePhone}
        profileAvatarUrl={profileAvatarUrl}
        onLogout={onLogout}
        navigation={navigation}
      />

      {/* Bottom Sheet - Votre position
          Composant modal affiché en bas de l'écran quand la navigation n'est pas disponible.
          Reprend le design de la capture: titre, carte/pin, informations de lieu et 3 actions. */}
      <Modal
        animationType="fade"
        transparent
        visible={positionOpen}
        onRequestClose={closePositionSheet}
      >
        <View style={homeStyles.bottomSheetOverlay}>
          {/* Zone sombre cliquable pour fermer */}
          <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={closePositionSheet} />
          <View style={homeStyles.bottomSheetContainer}>
            {/* Poignée de sheet */}
            <View style={homeStyles.sheetHandle} />
            <Text style={homeStyles.sheetTitle}>VOTRE POSITION</Text>

            {/* Carte / Aperçu avec MapPreview (tap pour ouvrir en grand) */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                if (navigation?.navigate) {
                  setPositionOpen(false);
                  navigation.navigate('RoutePlanner');
                }
              }}
              style={homeStyles.mapCard}
              accessibilityRole="button"
              accessibilityLabel="Ouvrir la carte en grand"
            >
              <MapPreview region={previewRegion} height={140} />
            </TouchableOpacity>
            <Text style={homeStyles.locationTitle}>Thiaroye Sur Mer</Text>
            <Text style={homeStyles.locationSubtitle}>Thiaroye, Département de Pikine, Région de Dakar</Text>

            {/* Lignes d'actions: enregistrer / modifier / partager */}
            <TouchableOpacity style={homeStyles.sheetItem}>
              <Text style={homeStyles.sheetItemIcon}>🔖</Text>
              <Text style={homeStyles.sheetItemText}>Enregistrer la position pour une utilisation ultérieure</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={homeStyles.sheetItem}>
              <Text style={homeStyles.sheetItemIcon}>✏️</Text>
              <Text style={homeStyles.sheetItemText}>Modifier votre position</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={homeStyles.sheetItem}>
              <Text style={homeStyles.sheetItemIcon}>↗️</Text>
              <Text style={homeStyles.sheetItemText}>Partager la position</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Home;