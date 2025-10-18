import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { isValidPin } from '../data/authData';
import { getApiUrl, logApi } from '../config/api';

interface PinLoginProps {
  onAuthenticated: () => void; // callback appelé quand le PIN est complété (4 chiffres)
}

// Écran de connexion par code PIN (4 chiffres)
// Sans dépendances: un TextInput caché pilote l'affichage de 4 cases
const PinLogin: React.FC<PinLoginProps> = ({ onAuthenticated }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);
  const [serverPin, setServerPin] = useState<string | null>(null);
  const [loadingPin, setLoadingPin] = useState<boolean>(false);

  // Fetch PIN from server if available
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoadingPin(true);
        const url = getApiUrl('/api/profile');
        logApi('PinLogin: Fetching PIN from', url);
        const res = await fetch(url);
        logApi('PinLogin: Profile response status:', res.status);
        if (!res.ok) throw new Error('fail');
        const data = await res.json();
        logApi('PinLogin: Profile data:', data);
        if (alive) {
          const p = (data?.pin ?? '').toString();
          logApi('PinLogin: Server PIN length:', p.length);
          setServerPin(p && p.length === 4 ? p : '');
        }
      } catch (e: any) {
        logApi('PinLogin: Fetch error:', e.message);
        if (alive) setServerPin('');
      } finally {
        if (alive) setLoadingPin(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  // Quand le PIN atteint 4 chiffres, on valide automatiquement
  useEffect(() => {
    if (pin.length === 4) {
      const ok = serverPin && serverPin.length === 4 ? (pin === serverPin) : isValidPin(pin);
      if (ok) {
        setError(null);
        setTimeout(() => onAuthenticated(), 200);
      } else {
        setError('Code incorrect');
        // léger délai pour laisser l’utilisateur voir l’erreur
        setTimeout(() => setPin(''), 300);
      }
    }
  }, [pin, onAuthenticated, serverPin]);

  const boxes = [0, 1, 2, 3];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
      {/* Titre */}
      <Text style={{ fontSize: 24, fontWeight: '800', marginBottom: 8 }}>Connexion</Text>
      <Text style={{ color: '#666', marginBottom: 8 }}>Entrez votre code à 4 chiffres</Text>
      {error ? (
        <Text style={{ color: '#d00', marginBottom: 16 }}>{error}</Text>
      ) : (
        <View style={{ height: 16 }} />
      )}

      {/* Cases PIN (affichage) */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => inputRef.current?.focus()}
        style={{ flexDirection: 'row', gap: 14, marginBottom: 24, alignItems: 'center' }}
      >
        {boxes.map((i) => {
          const char = pin[i] ?? '';
          const filled = Boolean(char);
          return (
            <View
              key={i}
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                borderWidth: 2,
                borderColor: filled ? '#ff5a5f' : '#E5E5E5',
                backgroundColor: filled ? '#ff5a5f' : 'transparent',
              }}
            >
            </View>
          );
        })}
      </TouchableOpacity>

      {/* Input réel (caché) */}
      <TextInput
        ref={inputRef}
        value={pin}
        onChangeText={(t) => {
          setError(null);
          setPin(t.replace(/\D/g, '').slice(0, 4));
        }}
        keyboardType="number-pad"
        maxLength={4}
        autoFocus
        caretHidden
        style={{ position: 'absolute', opacity: 0, height: 0, width: 0 }}
      />
    </View>
  );
};

export default PinLogin;
