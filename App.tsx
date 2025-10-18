import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import Home from './src/components/home'
import Splash from './src/components/Splash'
import PinLogin from './src/components/PinLogin'
import ProfileScreen from './src/screens/ProfileScreen'
import PositionScreen from './src/screens/PositionScreen'
import RoutePlannerScreen from './src/screens/RoutePlannerScreen'
import HistoryScreen from './src/screens/HistoryScreen'
import { defaultProfile, UserProfile } from './src/data/profileData'
import NoInternetScreen from './src/screens/NoInternetScreen'
import * as Network from 'expo-network'
import { getApiUrl, logApi } from './src/config/api'


// App: affiche un Splash (logo + barre de chargement) puis l'écran Home
const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true); // écran de chargement
  const [isAuthenticated, setIsAuthenticated] = useState(false); // statut PIN
  const [isDark, setIsDark] = useState(false); // thème sombre
  const [route, setRoute] = useState<'home' | 'profile' | 'position' | 'routePlanner' | 'history'>('home'); // mini-router
  const [routePlannerToText, setRoutePlannerToText] = useState<string>('');
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const [profileLoaded, setProfileLoaded] = useState<boolean>(false);
  const [historyVersion, setHistoryVersion] = useState<number>(0);

  useEffect(() => {
    // Simule un court chargement initial (peut être remplacé par un vrai boot async)
    const t = setTimeout(() => setShowSplash(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // Vérifie la connectivité réseau (avant l'auth)
  useEffect(() => {
    const check = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        setIsOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
      } catch {
        setIsOnline(false);
      }
    };
    check();
  }, []);

  const retryNetworkCheck = async () => {
    const state = await Network.getNetworkStateAsync();
    setIsOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
  };

  // Charge le profil depuis l'API une fois en ligne (et après auth pour simplifier)
  useEffect(() => {
    const load = async () => {
      if (isOnline) {
        try {
          const url = getApiUrl('/api/profile');
          logApi('Fetching profile from', url);
          const res = await fetch(url);
          logApi('Profile response status:', res.status);
          if (res.ok) {
            const data = await res.json();
            logApi('Profile data received:', data);
            setProfile({
              name: data?.name || defaultProfile.name,
              phone: data?.phone || defaultProfile.phone,
              avatarUrl: data?.avatarUrl || undefined,
              pin: data?.pin || undefined,
            });
          }
        } catch (e: any) {
          logApi('Profile fetch error:', e.message);
        }
      }
      setProfileLoaded(true);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnline]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View style={{ flex: 1 }}>
        {showSplash ? (
          <Splash />
        ) : isOnline === false ? (
          <NoInternetScreen onRetry={retryNetworkCheck} />
        ) : !isAuthenticated ? (
          <PinLogin onAuthenticated={() => setIsAuthenticated(true)} />
        ) : (
          route === 'home' ? (
            <Home
              navigation={{ navigate: (name: string) => {
                if (name === 'Position') setRoute('position');
                if (name === 'Profile') setRoute('profile');
                if (name === 'RoutePlanner') setRoute('routePlanner');
                if (name === 'History') setRoute('history');
              }}}
              isDark={isDark}
              onToggleTheme={() => setIsDark((v) => !v)}
              onOpenProfile={() => setRoute('profile')}
              profileName={profile.name}
              profilePhone={profile.phone}
              profileAvatarUrl={profile.avatarUrl}
              onLogout={() => { setIsAuthenticated(false); setRoute('home'); }}
              onSearchDestination={(text: string) => { setRoutePlannerToText(text); setRoute('routePlanner'); }}
              historyVersion={historyVersion}
            />
          ) : route === 'profile' ? (
            <ProfileScreen
              initialProfile={profile}
              onSave={async (p) => {
                try {
                  const url = getApiUrl('/api/profile');
                  logApi('Updating profile to', url);
                  const res = await fetch(url, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(p),
                  });
                  logApi('Profile update status:', res.status);
                } catch (e: any) {
                  logApi('Profile update error:', e.message);
                }
                setProfile(p);
                setRoute('home');
              }}
              onCancel={() => setRoute('home')}
            />
          ) : route === 'position' ? (
            <PositionScreen onLogout={() => { setIsAuthenticated(false); setRoute('home'); }} />
          ) : route === 'history' ? (
            <HistoryScreen
              navigation={{ goBack: () => setRoute('home') }}
              onBack={() => setRoute('home')}
            />
          ) : (
            <RoutePlannerScreen
              onBack={() => setRoute('home')}
              initialToText={routePlannerToText}
              onSaved={() => setHistoryVersion((v) => v + 1)}
            />
          )
        )}
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;