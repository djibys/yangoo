import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, Region, Polyline, LatLng, PROVIDER_GOOGLE, Circle } from 'react-native-maps';

export type MapPreviewProps = {
  region: Region;
  fromCoord?: { latitude: number; longitude: number } | null;
  toCoord?: { latitude: number; longitude: number } | null;
  height?: number;
  routeCoords?: LatLng[];
  trackCoords?: LatLng[];
  // Affiche un marqueur au centre de la région (utile pour la position actuelle)
  showCenterMarker?: boolean;
  centerMarkerColor?: string; // par défaut rouge
  // Position actuelle avec cercle de précision
  currentPosition?: { latitude: number; longitude: number; accuracy?: number } | null;
};

const MapPreview: React.FC<MapPreviewProps> = ({ region, fromCoord, toCoord, height = 200, routeCoords, trackCoords, showCenterMarker = false, centerMarkerColor = 'red', currentPosition }) => {
  return (
    <View style={[styles.container, { height }]}
      accessibilityLabel="Aperçu de la carte"
      accessibilityRole="image"
    >
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        region={region}
        pointerEvents="none"
      >
        {fromCoord && (
          <Marker coordinate={fromCoord} title="Départ" />
        )}
        {toCoord && (
          <Marker coordinate={toCoord} title="Arrivée" />
        )}
        {/* Position actuelle avec cercle de précision */}
        {currentPosition && (
          <>
            <Circle
              center={currentPosition}
              radius={currentPosition.accuracy || 50}
              fillColor="rgba(30, 144, 255, 0.2)"
              strokeColor="rgba(30, 144, 255, 0.5)"
              strokeWidth={2}
            />
            <Marker
              coordinate={currentPosition}
              title="Vous êtes ici"
              description="Position actuelle"
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: '#1e90ff',
                borderWidth: 3,
                borderColor: '#fff',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 3,
                elevation: 5,
              }} />
            </Marker>
          </>
        )}
        {/* Fallback: marqueur simple au centre */}
        {!currentPosition && showCenterMarker && (
          <Marker
            coordinate={{ latitude: region.latitude, longitude: region.longitude }}
            title="Position actuelle"
            pinColor={centerMarkerColor}
          />
        )}
        {routeCoords && routeCoords.length >= 2 && (
          <Polyline
            coordinates={routeCoords}
            strokeColor="#1e90ff"
            strokeWidth={4}
          />
        )}
        {trackCoords && trackCoords.length >= 2 && (
          <Polyline
            coordinates={trackCoords}
            strokeColor="#34c759"
            strokeWidth={4}
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
});

export default MapPreview;
