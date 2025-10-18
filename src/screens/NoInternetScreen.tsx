import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { colors, spacing, radii } from '../styles/theme';

interface NoInternetScreenProps {
  onRetry: () => void;
}

const NoInternetScreen: React.FC<NoInternetScreenProps> = ({ onRetry }) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
        <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: spacing.sm }}>Connexion requise</Text>
        <Text style={{ color: colors.textMuted, textAlign: 'center', marginBottom: spacing.lg }}>
          Une connexion Internet est nécessaire pour ouvrir l'application et s'authentifier.
        </Text>
        <TouchableOpacity
          onPress={onRetry}
          style={{ backgroundColor: colors.primary, paddingHorizontal: 20, height: 48, borderRadius: radii.lg, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#fff', fontWeight: '700' }}>Réessayer</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default NoInternetScreen;
