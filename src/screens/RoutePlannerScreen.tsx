import React, { useEffect, useRef, useState } from 'react';
import { 
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Linking,
  TextInput,
  Alert
} from 'react-native';
import { homeStyles } from '../styles/homeStyles';
import type { Region, LatLng } from 'react-native-maps';
import * as Location from 'expo-location';
import { addSavedRoute, savedRoutes } from '../data/carteData';
import MapPreview from '../components/MapPreview';
import AddressAutocomplete, { AddressSuggestion } from '../components/AddressAutocomplete';
import { getApiUrl, logApi } from '../config/api';

type RoutePlannerScreenProps = {
  onBack?: () => void;
  initialToText?: string;
  onSaved?: () => void;
};

const RoutePlannerScreen: React.FC<RoutePlannerScreenProps> = ({ onBack, initialToText, onSaved }) => {
  const [region, setRegion] = useState<Region>({
    latitude: 14.7167,
    longitude: -17.4677,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tracking, setTracking] = useState<boolean>(false);

  const watchRef = useRef<Location.LocationSubscription | null>(null);

  const [fromText, setFromText] = useState<string>('');
  const [toText, setToText] = useState<string>(initialToText ?? '');
  const [fromCoord, setFromCoord] = useState<{ latitude: number; longitude: number } | null>(null);
  const [toCoord, setToCoord] = useState<{ latitude: number; longitude: number } | null>(null);
  const [currentCoord, setCurrentCoord] = useState<{ latitude: number; longitude: number } | null>(null);
  const [currentPosition, setCurrentPosition] = useState<{ latitude: number; longitude: number; accuracy?: number } | null>(null);
  const [trackCoords, setTrackCoords] = useState<LatLng[]>([]);
  const [routeCoords, setRouteCoords] = useState<LatLng[]>([]);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (isMounted) {
            setError('Permission de localisation refusée');
            setLoading(false);
          }
          return;
        }
        const services = await Location.hasServicesEnabledAsync();
        if (!services) {
          if (isMounted) {
            setError('Les services de localisation sont désactivés');
            setLoading(false);
          }
          return;
        }
        const loc = await Location.getCurrentPositionAsync({ 
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 5000,
          distanceInterval: 0
        });
        if (isMounted) {
          const newRegion: Region = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          };
          setRegion(newRegion);
          const pos = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
          setCurrentCoord(pos);
          setCurrentPosition({ ...pos, accuracy: loc.coords.accuracy || undefined });
          setTrackCoords([pos]);
          setError(null);
        }
      } catch (e: any) {
        if (isMounted) setError(`Erreur: ${e.message || 'Impossible de récupérer la localisation'}`);
      } finally {
        if (isMounted) {
          setLoading(false);
          if (!tracking) startTracking();
        }
      }
    })();
    return () => {
      isMounted = false;
      watchRef.current?.remove?.();
      watchRef.current = null;
    };
  }, []);

  const startTracking = async () => {
    setError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Permission de localisation refusée');
        return;
      }
      const services = await Location.hasServicesEnabledAsync();
      if (!services) {
        setError('Activez les services de localisation');
        return;
      }
      watchRef.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, timeInterval: 3000, distanceInterval: 10 },
        (loc) => {
          const pos = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
          setRegion((prev) => ({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: prev.latitudeDelta,
            longitudeDelta: prev.longitudeDelta,
          }));
          setCurrentCoord(pos);
          setCurrentPosition({ ...pos, accuracy: loc.coords.accuracy || undefined });
          setTrackCoords((prev) => [...prev, pos]);
        }
      );
      setTracking(true);
    } catch (e: any) {
      setError(`Erreur: ${e.message}`);
    }
  };

  const stopTracking = () => {
    watchRef.current?.remove?.();
    watchRef.current = null;
    setTracking(false);
  };

  const openDeviceLocationSettings = () => {
    Linking.openSettings();
  };

  const geocodeAddress = async (addr: string) => {
    const res = await Location.geocodeAsync(addr);
    if (!res || res.length === 0) {
      throw new Error('Adresse introuvable');
    }
    return { latitude: res[0].latitude, longitude: res[0].longitude };
  };

  const handleSearch = async () => {
    setError(null);
    if (!fromText.trim() || !toText.trim()) {
      Alert.alert('Attention', 'Veuillez renseigner le départ et l\'arrivée');
      return;
    }
    try {
      const [fromC, toC] = await Promise.all([
        geocodeAddress(fromText),
        geocodeAddress(toText),
      ]);
      setFromCoord(fromC);
      setToCoord(toC);
      setRouteCoords([
        { latitude: fromC.latitude, longitude: fromC.longitude },
        { latitude: toC.latitude, longitude: toC.longitude },
      ]);
      const minLat = Math.min(fromC.latitude, toC.latitude);
      const maxLat = Math.max(fromC.latitude, toC.latitude);
      const minLng = Math.min(fromC.longitude, toC.longitude);
      const maxLng = Math.max(fromC.longitude, toC.longitude);
      const centerLat = (minLat + maxLat) / 2;
      const centerLng = (minLng + maxLng) / 2;
      const latDelta = Math.max(0.02, (maxLat - minLat) * 1.8);
      const lngDelta = Math.max(0.02, (maxLng - minLng) * 1.8);
      setRegion({
        latitude: centerLat,
        longitude: centerLng,
        latitudeDelta: latDelta,
        longitudeDelta: lngDelta,
      });
      Alert.alert('Succès', 'Itinéraire affiché sur la carte');
    } catch (e: any) {
      Alert.alert('Erreur', `Impossible de localiser: ${e.message}`);
    }
  };

  const handleSaveRoute = () => {
    if (!fromText.trim() || !toText.trim()) {
      Alert.alert('Attention', 'Veuillez renseigner le départ et l\'arrivée');
      return;
    }
    addSavedRoute(fromText.trim(), toText.trim());
    // Persist to backend API (non bloquant)
    (async () => {
      try {
        const historyUrl = getApiUrl('/api/history');
        const routesUrl = getApiUrl('/api/routes');
        logApi('Saving history to', historyUrl);
        logApi('Saving route to', routesUrl);
        
        const results = await Promise.all([
          fetch(historyUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ adresse: toText.trim(), ville: fromText.trim(), temps: '—' })
          }),
          fetch(routesUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ from: fromText.trim(), to: toText.trim() })
          })
        ]);
        
        logApi('History save status:', results[0].status);
        logApi('Route save status:', results[1].status);
        
        // Notifier l'accueil de rafraîchir
        onSaved && onSaved();
      } catch (e: any) {
        logApi('Save error:', e.message);
      }
    })();
    Alert.alert('Succès', 'Trajet enregistré dans l\'historique');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <TouchableOpacity
            accessibilityLabel="Revenir à l'accueil"
            onPress={() => onBack && onBack()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
              backgroundColor: '#f2f2f2',
            }}
          >
            <Text style={{ fontSize: 18 }}>←</Text>
          </TouchableOpacity>
          <Text style={[homeStyles.sheetTitle, { marginBottom: 0 }]}>PLANIFICATEUR D'ITINÉRAIRE</Text>
        </View>
        <View
          style={{
            height: 420,
            borderRadius: 16,
            overflow: 'hidden',
            marginBottom: 16,
            backgroundColor: '#f0f0f0',
          }}
        >
          <MapPreview
            region={region}
            fromCoord={fromCoord}
            toCoord={toCoord}
            routeCoords={routeCoords}
            trackCoords={trackCoords}
            currentPosition={currentPosition}
            height={420}
          />
          <TouchableOpacity
            accessibilityLabel="Centrer sur ma position"
            onPress={() => {
              if (currentCoord) {
                setRegion((prev) => ({
                  latitude: currentCoord.latitude,
                  longitude: currentCoord.longitude,
                  latitudeDelta: prev.latitudeDelta,
                  longitudeDelta: prev.longitudeDelta,
                }));
              }
            }}
            style={{
              position: 'absolute',
              right: 12,
              bottom: 12,
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: '#ffffff',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text style={{ fontSize: 22 }}>🎯</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontWeight: '700', marginBottom: 8, fontSize: 14 }}>📍 Départ</Text>
          <AddressAutocomplete
            value={fromText}
            onChangeText={setFromText}
            placeholder="Ex: Thiaroye, Dakar"
            placeholderTextColor="#999"
            countryCode="sn"
            city="Dakar"
            onSelectAddress={(suggestion: AddressSuggestion) => {
              setFromCoord({
                latitude: parseFloat(suggestion.lat),
                longitude: parseFloat(suggestion.lon),
              });
            }}
            returnKeyType="next"
          />
          <Text style={{ fontWeight: '700', marginTop: 12, marginBottom: 8, fontSize: 14 }}>🎯 Arrivée</Text>
          <AddressAutocomplete
            value={toText}
            onChangeText={setToText}
            placeholder="Ex: Place de l'Indépendance, Dakar"
            placeholderTextColor="#999"
            countryCode="sn"
            city="Dakar"
            onSelectAddress={(suggestion: AddressSuggestion) => {
              setToCoord({
                latitude: parseFloat(suggestion.lat),
                longitude: parseFloat(suggestion.lon),
              });
            }}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
            <TouchableOpacity
              onPress={handleSearch}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 12,
                backgroundColor: '#1e90ff',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>Afficher l'itinéraire</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSaveRoute}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 12,
                backgroundColor: '#2c2c2c',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>💾 Sauvegarder</Text>
            </TouchableOpacity>
          </View>
        </View>

        {error && (
          <TouchableOpacity
            onPress={openDeviceLocationSettings}
            style={{
              backgroundColor: '#fff3cd',
              borderLeftWidth: 4,
              borderLeftColor: '#ffc107',
              padding: 16,
              borderRadius: 12,
              marginBottom: 16
            }}
          >
            <Text style={{ color: '#856404', fontWeight: '600', marginBottom: 4 }}>⚠️ {error}</Text>
            <Text style={{ color: '#856404', fontSize: 12 }}>Toucher pour ouvrir les paramètres</Text>
          </TouchableOpacity>
        )}

        <Text style={[homeStyles.locationTitle, { marginBottom: 12 }]}>📚 Historique des trajets</Text>
        {savedRoutes.length === 0 ? (
          <View style={{ padding: 24, alignItems: 'center', backgroundColor: '#f9f9f9', borderRadius: 12 }}>
            <Text style={{ fontSize: 40, marginBottom: 8 }}>🗺️</Text>
            <Text style={{ color: '#999', textAlign: 'center' }}>Aucun trajet enregistré</Text>
          </View>
        ) : (
          savedRoutes.map((route) => (
            <TouchableOpacity
              key={route.id}
              style={[homeStyles.sheetItem, { backgroundColor: '#f9f9f9', marginBottom: 8, borderRadius: 12 }]}
            >
              <Text style={homeStyles.sheetItemIcon}>🗺️</Text>
              <View style={{ flex: 1 }}>
                <Text style={homeStyles.sheetItemText}>{route.from} → {route.to}</Text>
                <Text style={{ color: '#999', fontSize: 12 }}>#{route.id}</Text>
              </View>
              <Text style={homeStyles.sheetChevron}>›</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default RoutePlannerScreen;
