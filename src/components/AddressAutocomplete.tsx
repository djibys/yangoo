import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  TextInputProps,
} from 'react-native';

export type AddressSuggestion = {
  display_name: string;
  lat: string;
  lon: string;
  place_id: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    suburb?: string;
    road?: string;
    [key: string]: any;
  };
};

type AddressAutocompleteProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSelectAddress?: (suggestion: AddressSuggestion) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  style?: TextInputProps['style'];
  containerStyle?: any;
  countryCode?: string; // Code pays ISO (ex: 'sn' pour Sénégal)
  city?: string; // Ville à prioriser
  debounceMs?: number;
  minChars?: number;
  returnKeyType?: TextInputProps['returnKeyType'];
  onSubmitEditing?: () => void;
  autoFocus?: boolean;
};

const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
  value,
  onChangeText,
  onSelectAddress,
  placeholder = 'Entrez une adresse',
  placeholderTextColor = '#999',
  style,
  containerStyle,
  countryCode = 'sn', // Sénégal par défaut
  city = 'Dakar',
  debounceMs = 500,
  minChars = 3,
  returnKeyType,
  onSubmitEditing,
  autoFocus = false,
}) => {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Don't search if text is too short
    if (value.trim().length < minChars) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // Debounce the search
    debounceRef.current = setTimeout(() => {
      searchAddress(value);
    }, debounceMs);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [value, minChars, debounceMs]);

  const searchAddress = async (query: string) => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      // Nominatim API (OpenStreetMap)
      // Format de recherche pour améliorer la pertinence au Sénégal
      const searchQuery = city ? `${query}, ${city}, ${countryCode}` : `${query}, ${countryCode}`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        searchQuery
      )}&countrycodes=${countryCode}&limit=5&addressdetails=1`;

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'YangoApp/1.0',
        },
      });

      if (!response.ok) {
        throw new Error('Erreur de recherche');
      }

      const data: AddressSuggestion[] = await response.json();
      setSuggestions(data);
      setShowSuggestions(data.length > 0);
    } catch (error) {
      console.error('Erreur autocomplétion:', error);
      setSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSuggestion = (suggestion: AddressSuggestion) => {
    onChangeText(suggestion.display_name);
    setShowSuggestions(false);
    setSuggestions([]);
    if (onSelectAddress) {
      onSelectAddress(suggestion);
    }
  };

  const formatDisplayName = (displayName: string) => {
    // Nettoyer l'affichage pour le rendre plus lisible
    const parts = displayName.split(',');
    if (parts.length > 3) {
      return parts.slice(0, 3).join(',');
    }
    return displayName;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          onChangeText={(text) => {
            onChangeText(text);
            setShowSuggestions(true);
          }}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          style={[styles.input, style]}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          autoFocus={autoFocus}
          autoCorrect={false}
          autoCapitalize="words"
        />
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#666" />
          </View>
        )}
      </View>

      {showSuggestions && suggestions.length > 0 && (
        <View style={styles.suggestionsContainer}>
          <View style={styles.suggestionsList}>
            {suggestions.map((item) => (
              <TouchableOpacity
                key={item.place_id}
                style={styles.suggestionItem}
                onPress={() => handleSelectSuggestion(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.suggestionIcon}>📍</Text>
                <View style={styles.suggestionTextContainer}>
                  <Text style={styles.suggestionText} numberOfLines={2}>
                    {formatDisplayName(item.display_name)}
                  </Text>
                  {item.address?.city && (
                    <Text style={styles.suggestionSubtext}>
                      {item.address.city}
                      {item.address.road ? `, ${item.address.road}` : ''}
                    </Text>
                  )}
                </View>
                <Text style={styles.suggestionChevron}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 16,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
    paddingRight: 40,
  },
  loadingContainer: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  suggestionsContainer: {
    position: 'absolute',
    top: 52,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    maxHeight: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1001,
  },
  suggestionsList: {
    maxHeight: 250,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  suggestionIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  suggestionTextContainer: {
    flex: 1,
  },
  suggestionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 2,
  },
  suggestionSubtext: {
    fontSize: 12,
    color: '#666',
  },
  suggestionChevron: {
    fontSize: 20,
    color: '#ccc',
    marginLeft: 8,
  },
});

export default AddressAutocomplete;
