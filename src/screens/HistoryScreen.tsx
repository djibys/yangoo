import React, { useState, useEffect, useCallback, memo } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Swipeable } from 'react-native-gesture-handler';
import { historyStyles } from '../styles/historyStyles';
import { getApiUrl, logApi } from '../config/api';

type HistoryScreenProps = {
  navigation?: any;
  onBack?: () => void;
};

type ApiHistoryItem = {
  _id: string;
  adresse: string;
  ville: string;
  temps?: string;
  createdAt?: string;
};

const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation, onBack }) => {
  const [history, setHistory] = useState<ApiHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Charger l'historique depuis l'API
  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      const url = getApiUrl('/api/history');
      logApi('Fetching history from', url);
      const res = await fetch(url);
      logApi('History response status:', res.status);
      if (!res.ok) throw new Error('http');
      const items: ApiHistoryItem[] = await res.json();
      logApi('History items count:', items.length);
      setHistory(items || []);
    } catch (e: any) {
      logApi('History fetch error:', e.message);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  // Supprimer un élément de l'historique
  const handleDeleteHistory = useCallback(async (id: string, adresse: string) => {
    Alert.alert(
      'Supprimer',
      `Supprimer "${adresse}" de l'historique ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeletingId(id);
              const url = getApiUrl(`/api/history/${id}`);
              logApi('Deleting history item', id);
              const res = await fetch(url, { method: 'DELETE' });
              logApi('Delete response status:', res.status);
              if (!res.ok) throw new Error('Failed to delete');
              // Mise à jour locale
              setHistory(prev => prev.filter(item => item._id !== id));
            } catch (e) {
              console.error('[API] Error deleting history:', e);
              Alert.alert('Erreur', 'Impossible de supprimer l\'élément');
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  }, []);

  // Supprimer tout l'historique
  const handleDeleteAllHistory = useCallback(async () => {
    if (history.length === 0) return;
    Alert.alert(
      'Tout supprimer',
      `Supprimer tous les ${history.length} éléments de l'historique ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Tout supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              // Suppression en parallèle
              const deletePromises = history.map(item =>
                fetch(getApiUrl(`/api/history/${item._id}`), { method: 'DELETE' })
              );
              await Promise.all(deletePromises);
              setHistory([]);
              logApi('All history deleted');
            } catch (e) {
              console.error('[API] Error deleting all history:', e);
              Alert.alert('Erreur', 'Impossible de supprimer l\'historique');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  }, [history]);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '—';
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'À l\'instant';
      if (diffMins < 60) return `Il y a ${diffMins} min`;
      if (diffHours < 24) return `Il y a ${diffHours}h`;
      if (diffDays < 7) return `Il y a ${diffDays}j`;
      
      return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
    } catch {
      return '—';
    }
  };

  // Actions affichées lors du swipe vers la gauche (supprimer)
  const renderRightActions = (item: ApiHistoryItem) => (
    <TouchableOpacity
      onPress={() => handleDeleteHistory(item._id, item.adresse)}
      style={{
        backgroundColor: '#ff3b30',
        justifyContent: 'center',
        alignItems: 'center',
        width: 96,
        marginVertical: 6,
        borderRadius: 12,
      }}
    >
      <Text style={{ color: 'white', fontWeight: '600' }}>Supprimer</Text>
    </TouchableOpacity>
  );

  const keyExtractor = useCallback((item: ApiHistoryItem) => item._id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<ApiHistoryItem> | null | undefined, index: number) => ({
      length: 72,
      offset: 72 * index,
      index,
    }),
    []
  );

  const HistoryListItem = memo(({ item }: { item: ApiHistoryItem }) => (
    <Swipeable
      renderRightActions={() => renderRightActions(item)}
      overshootRight={false}
      onSwipeableOpen={(direction) => {
        if (direction === 'right') {
          handleDeleteHistory(item._id, item.adresse);
        }
      }}
    >
      <View style={historyStyles.historyItem}>
        <View style={historyStyles.historyItemContent}>
          <View style={historyStyles.iconContainer}>
            <Text style={historyStyles.icon}>📍</Text>
          </View>
          <View style={historyStyles.textContainer}>
            <Text style={historyStyles.address}>{item.adresse}</Text>
            <Text style={historyStyles.city}>{item.ville}</Text>
          </View>
        </View>
        <View style={historyStyles.timeContainer}>
          <Text style={historyStyles.time}>
            {item.temps || formatDate(item.createdAt)}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleDeleteHistory(item._id, item.adresse)}
          disabled={deletingId === item._id}
          style={[
            historyStyles.deleteButton,
            { opacity: deletingId === item._id ? 0.5 : 1 }
          ]}
        >
          <Text style={historyStyles.deleteIcon}></Text>
        </TouchableOpacity>
      </View>
    </Swipeable>
  ));

  return (
    <SafeAreaView style={historyStyles.container}>
      {/* Header */}
      <View style={historyStyles.header}>
        <TouchableOpacity onPress={handleBack} style={historyStyles.backButton}>
          <Text style={historyStyles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={historyStyles.headerTitle}>Historique</Text>
        {history.length > 0 && !loading && (
          <TouchableOpacity
            onPress={handleDeleteAllHistory}
            style={historyStyles.deleteAllButton}
          >
            <Text style={historyStyles.deleteAllText}>Tout supprimer</Text>
          </TouchableOpacity>
        )}
        {(history.length === 0 || loading) && <View style={{ width: 80 }} />}
      </View>

      {/* Content */}
      {loading ? (
        <View style={historyStyles.loadingContainer}>
          <ActivityIndicator size="large" color="#333" />
          <Text style={historyStyles.loadingText}>Chargement...</Text>
        </View>
      ) : history.length === 0 ? (
        <View style={historyStyles.emptyContainer}>
          <Text style={historyStyles.emptyIcon}>📋</Text>
          <Text style={historyStyles.emptyTitle}>Aucun historique</Text>
          <Text style={historyStyles.emptySubtitle}>
            Vos recherches et trajets récents apparaîtront ici
          </Text>
        </View>
      ) : (
        <FlatList
          style={historyStyles.content}
          contentContainerStyle={historyStyles.listContainer}
          data={history}
          keyExtractor={keyExtractor}
          renderItem={({ item }) => <HistoryListItem item={item} />}
          initialNumToRender={12}
          windowSize={5}
          removeClippedSubviews
          getItemLayout={getItemLayout}
        />
      )}
    </SafeAreaView>
  );
};

export default HistoryScreen;
