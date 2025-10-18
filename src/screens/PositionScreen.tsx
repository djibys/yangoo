import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Platform } from 'react-native';
import { homeStyles } from '../styles/homeStyles';
import type { Region } from 'react-native-maps';
import * as Location from 'expo-location';
import * as ScreenOrientation from 'expo-screen-orientation';
// No saved routes/history on this compact screen
import MapPreview from '../components/MapPreview';
import AppBar from '../navigations/AppBar';
import MenuBurger from '../navigations/MenuBurger';
type PositionScreenProps = {
  onLogout?: () => void;
};

const PositionScreen: React.FC<PositionScreenProps> = ({ onLogout }) => {
  // États de la carte
  const [region, setRegion] = useState<Region>({
    latitude: 14.7167,
    longitude: -17.4677,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  });

  // Position actuelle avec précision
  const [currentPosition, setCurrentPosition] = useState<{ latitude: number; longitude: number; accuracy?: number } | null>(null);

  // Chargement non affiché dans l'UI, on simplifie
  const [error, setError] = useState<string | null>(null);
  const watchRef = useRef<Location.LocationSubscription | null>(null);

  // Autoriser la rotation (paysage/portrait) uniquement sur cet écran
  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        // Certaines versions/plateformes n'exposent pas ALL_BUT_UPSIDE_DOWN.
        // On bascule sur ALL si indisponible et on évite le web.
        if (Platform.OS !== 'web') {
          const lock =
            (ScreenOrientation.OrientationLock as any).ALL_BUT_UPSIDE_DOWN ??
            ScreenOrientation.OrientationLock.ALL;
          await ScreenOrientation.lockAsync(lock);
        }
      } catch {}
    })();
    return () => {
      // Restaure le comportement par défaut défini dans app.json
      (async () => {
        try { await ScreenOrientation.unlockAsync(); } catch {}
      })();
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (isMounted) {
            setError('Permission de localisation refusée');
          }
          return;
        }
        const services = await Location.hasServicesEnabledAsync();
        if (!services) {
          if (isMounted) {
            setError('Les services de localisation sont désactivés');
          }
          return;
        }
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        if (isMounted) {
          const newRegion = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          };
          setRegion(newRegion);
          setCurrentPosition({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            accuracy: loc.coords.accuracy || undefined,
          });
          setError(null);
        }

        // Démarre le suivi temps réel (mise à jour de la région)
        watchRef.current = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.Balanced,
            timeInterval: 3000,
            distanceInterval: 10,
          },
          (update) => {
            const newPos = {
              latitude: update.coords.latitude,
              longitude: update.coords.longitude,
              accuracy: update.coords.accuracy || undefined,
            };
            setRegion((prev) => ({
              latitude: update.coords.latitude,
              longitude: update.coords.longitude,
              latitudeDelta: prev.latitudeDelta,
              longitudeDelta: prev.longitudeDelta,
            }));
            setCurrentPosition(newPos);
          }
        );
      } catch (e: any) {
        if (isMounted) setError(`Erreur: ${e.message || 'Impossible de récupérer la localisation'}`);
      }
    })();
    return () => {
      isMounted = false;
      // Arrête le suivi
      try { watchRef.current?.remove?.(); } catch {}
      watchRef.current = null;
    };
  }, []);

  // État local pour le menu burger
  const [menuOpen, setMenuOpen] = useState(false);
  const handleMenuPress = () => setMenuOpen((p) => !p);
  const closeMenu = () => setMenuOpen(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {/* AppBar avec bouton Déconnexion */}
      <AppBar onMenuPress={handleMenuPress} onLogoPress={() => {}} />
      <ScrollView contentContainerStyle={{ padding: 12 }}>
        <View style={{
          backgroundColor: '#fff',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          paddingHorizontal: 16,
          paddingTop: 10,
          paddingBottom: 24,
        }}>
          <View style={homeStyles.sheetHandle} />
          <Text style={homeStyles.sheetTitle}>VOTRE POSITION</Text>

          <View style={homeStyles.mapCard}>
            <MapPreview region={region} height={140} currentPosition={currentPosition} />
          </View>

          <Text style={[homeStyles.locationTitle, { marginBottom: 4 }]}>
            Thiaroye Sur Mer
          </Text>
          <Text style={homeStyles.locationSubtitle}>
            Thiaroye, Département de Pikine, Région de Dakar
          </Text>

          <View style={{ marginTop: 8 }}>
            <TouchableOpacity style={[homeStyles.sheetItem, { backgroundColor: '#fff' }]}>
              <Text style={homeStyles.sheetItemIcon}>🔖</Text>
              <Text style={homeStyles.sheetItemText}>Enregistrer la position pour une utilisation ultérieure</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[homeStyles.sheetItem, { backgroundColor: '#fff' }]}>
              <Text style={homeStyles.sheetItemIcon}>✏️</Text>
              <Text style={homeStyles.sheetItemText}>Modifier votre position</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[homeStyles.sheetItem, { backgroundColor: '#fff' }]}>
              <Text style={homeStyles.sheetItemIcon}>↗️</Text>
              <Text style={homeStyles.sheetItemText}>Partager la position</Text>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
          </View>

          {error && (
            <Text style={{ color: '#856404', marginTop: 12 }}>{error}</Text>
          )}
        </View>
      </ScrollView>
      {/* Menu Burger avec action de déconnexion */}
      <MenuBurger
        isOpen={menuOpen}
        onClose={closeMenu}
        isDark={false}
        onToggleTheme={() => {}}
        onOpenProfile={undefined}
        profileName={undefined}
        profilePhone={undefined}
        onLogout={onLogout}
      />
    </SafeAreaView>
  );
};

export default PositionScreen;