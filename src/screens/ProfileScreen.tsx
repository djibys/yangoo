import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { UserProfile } from '../data/profileData';

interface ProfileScreenProps {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onCancel: () => void;
}

// Écran de profil: permet de modifier nom et téléphone
const ProfileScreen: React.FC<ProfileScreenProps> = ({ initialProfile, onSave, onCancel }) => {
  const [name, setName] = useState(initialProfile.name);
  const [phone, setPhone] = useState(initialProfile.phone);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(initialProfile.avatarUrl);
  const [currentPin] = useState<string>(initialProfile.pin || '****');
  const [newPin, setNewPin] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);

  const canSave = name.trim().length > 0 && phone.trim().length > 0;

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission à la photothèque refusée');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setAvatarUrl(result.assets[0].uri);
      }
    } catch (e: any) {
      console.warn('Image pick error', e?.message || e);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: 16 }}>Mon profil</Text>

        {/* Avatar preview */}
        <View style={{ alignItems: 'center', marginBottom: 16 }}>
          {avatarUrl ? (
            <Image 
              source={{ uri: avatarUrl }} 
              style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: '#eee' }}
              onError={() => {
                // Si l'image ne charge pas, reset l'URL
                setAvatarUrl(undefined);
              }}
            />
          ) : (
            <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: '#e0e0e0', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 40, fontWeight: 'bold', color: '#666' }}>
                {name?.[0]?.toUpperCase() || 'U'}
              </Text>
            </View>
          )}
          <TouchableOpacity
            onPress={pickImage}
            style={{ marginTop: 12, paddingHorizontal: 12, height: 36, borderRadius: 8, backgroundColor: '#1e90ff', alignItems: 'center', justifyContent: 'center' }}
            accessibilityRole="button"
            accessibilityLabel="Choisir une photo"
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>📷 Choisir une photo</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ color: '#555', marginBottom: 6 }}>Nom</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Votre nom"
          style={{
            height: 48,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E5E5E5',
            paddingHorizontal: 12,
            marginBottom: 16,
          }}
        />

        <Text style={{ color: '#555', marginBottom: 6 }}>Téléphone</Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="Votre numéro"
          keyboardType="phone-pad"
          style={{
            height: 48,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E5E5E5',
            paddingHorizontal: 12,
            marginBottom: 16,
          }}
        />

        {/* PIN change */}
        <Text style={{ fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 8 }}>Sécurité</Text>
        <View style={{ backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, marginBottom: 12 }}>
          <Text style={{ color: '#555', fontSize: 12, marginBottom: 4 }}>PIN actuel</Text>
          <Text style={{ fontSize: 16, fontWeight: '600', letterSpacing: 4 }}>{currentPin}</Text>
        </View>
        <Text style={{ color: '#555', marginBottom: 6 }}>Nouveau code PIN (4 chiffres)</Text>
        <TextInput
          value={newPin}
          onChangeText={(t) => { setPinError(null); setNewPin(t.replace(/\D/g, '').slice(0, 4)); }}
          placeholder="****"
          keyboardType="number-pad"
          maxLength={4}
          style={{
            height: 48,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E5E5E5',
            paddingHorizontal: 12,
            marginBottom: 12,
          }}
        />
        <Text style={{ color: '#555', marginBottom: 6 }}>Confirmer le PIN</Text>
        <TextInput
          value={confirmPin}
          onChangeText={(t) => { setPinError(null); setConfirmPin(t.replace(/\D/g, '').slice(0, 4)); }}
          placeholder="****"
          keyboardType="number-pad"
          maxLength={4}
          style={{
            height: 48,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E5E5E5',
            paddingHorizontal: 12,
            marginBottom: 8,
          }}
        />
        {pinError ? <Text style={{ color: '#d00', marginBottom: 8 }}>{pinError}</Text> : null}

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity
            onPress={onCancel}
            style={{ paddingHorizontal: 16, height: 48, borderRadius: 10, borderWidth: 1, borderColor: '#E5E5E5', alignItems: 'center', justifyContent: 'center', flex: 1 }}
          >
            <Text>Annuler</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              if (!canSave) return;
              // Validate PIN if provided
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
              const payload: UserProfile = {
                name: name.trim(),
                phone: phone.trim(),
              };
              if (avatarUrl && avatarUrl.trim().length > 0) payload.avatarUrl = avatarUrl.trim();
              if (newPin.length === 4 && newPin === confirmPin) payload.pin = newPin;
              onSave(payload);
            }}
            disabled={!canSave}
            style={{ paddingHorizontal: 16, height: 48, borderRadius: 10, backgroundColor: canSave ? '#ff5a5f' : '#ffd6d8', alignItems: 'center', justifyContent: 'center', flex: 1 }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Enregistrer</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
