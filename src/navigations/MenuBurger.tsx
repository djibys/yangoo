import React, { memo } from 'react';
import { View, TouchableOpacity, Text, Image, ScrollView, Switch } from 'react-native';
import { menuStyles } from '../styles/menuStyles';
import { menuItems, MenuItem } from '../data/menuData';

interface MenuBurgerProps {
  isOpen: boolean;
  onClose: () => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenProfile?: () => void;
  profileName?: string;
  profilePhone?: string;
  profileAvatarUrl?: string;
  onLogout?: () => void;
  navigation?: any;
}

const MenuBurger: React.FC<MenuBurgerProps> = ({ isOpen, onClose, isDark = false, onToggleTheme, onOpenProfile, profileName, profilePhone, profileAvatarUrl, onLogout, navigation }) => {
  if (!isOpen) return null;

  const handleMenuItemPress = (item: MenuItem) => {
    const isHistorique = item.titre.toLowerCase() === 'historique';
    
    if (isHistorique && navigation?.navigate) {
      onClose();
      navigation.navigate('History');
    }
  };

  return (
    <>
      <TouchableOpacity 
        style={menuStyles.menuOverlay} 
        onPress={onClose}
        activeOpacity={1}
      />
      <View style={[menuStyles.menuDrawer, isDark && { backgroundColor: '#111' }]}>
        <TouchableOpacity onPress={onClose} style={menuStyles.closeButton}>
          <Text style={[menuStyles.closeIcon, isDark && { color: '#fff' }]}>✕</Text>
        </TouchableOpacity>
        
        <ScrollView style={menuStyles.menuContent}>
          {/* Profil utilisateur */}
          <TouchableOpacity onPress={onOpenProfile} activeOpacity={0.8} style={[menuStyles.profileSection, isDark && { borderBottomColor: '#222' }]}>
            <View style={menuStyles.profileImageContainer}>
              {profileAvatarUrl ? (
                <Image 
                  source={{ uri: profileAvatarUrl }} 
                  style={menuStyles.profileImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={[menuStyles.profileImage, { backgroundColor: '#e0e0e0', alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#666' }}>
                    {(profileName || 'U')[0].toUpperCase()}
                  </Text>
                </View>
              )}
            </View>
            <Text style={[menuStyles.profileName, isDark && { color: '#fff' }]}>{profileName || 'Utilisateur'}</Text>
            <Text style={[menuStyles.profilePhone, isDark && { color: '#aaa' }]}>{profilePhone || ''}</Text>
          </TouchableOpacity>

          {/* Liste des éléments du menu */}
          {menuItems.map((item: MenuItem) => {
            const isSettings = item.titre.toLowerCase() === 'paramètres';
            return (
              <TouchableOpacity 
                key={item.id} 
                style={[
                  menuStyles.menuItem,
                  isDark && { borderBottomColor: '#222' },
                  item.isSpecial && menuStyles.menuItemSpecial
                ]}
                activeOpacity={isSettings ? 1 : 0.7}
                onPress={() => !isSettings && handleMenuItemPress(item)}
              >
                <View style={menuStyles.menuItemLeft}>
                  <Text style={[menuStyles.menuItemIcon, isDark && { color: '#fff' }]}>{item.icon}</Text>
                  <View style={menuStyles.menuItemTextContainer}>
                    <Text style={[
                      menuStyles.menuItemText,
                      isDark && { color: '#fff' },
                      item.isSpecial && menuStyles.menuItemTextSpecial
                    ]}>
                      {isSettings ? 'paramètres' : item.titre}
                    </Text>
                    {item.sousTitre && !isSettings && (
                      <Text style={[menuStyles.menuItemSubText, isDark && { color: '#aaa' }]}>{item.sousTitre}</Text>
                    )}
                  </View>
                </View>
                {isSettings ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={[{ color: '#666' }, isDark && { color: '#ddd' }]}>Mode sombre</Text>
                    <Switch
                      value={isDark}
                      onValueChange={onToggleTheme}
                      trackColor={{ false: '#d3d3d3', true: '#555' }}
                      thumbColor={isDark ? '#fff' : '#fff'}
                    />
                  </View>
                ) : (
                  item.hasArrow && (
                    <Text style={[menuStyles.menuItemArrow, isDark && { color: '#555' }]}>›</Text>
                  )
                )}
              </TouchableOpacity>
            );
          })}

          {/* Déconnexion */}
          {onLogout && (
            <TouchableOpacity 
              onPress={onLogout}
              style={[menuStyles.menuItem, menuStyles.menuItemSpecial]}
              accessibilityRole="button"
              accessibilityLabel="Se déconnecter"
            >
              <View style={menuStyles.menuItemLeft}>
                <Text style={menuStyles.menuItemIcon}>🔓</Text>
                <View style={menuStyles.menuItemTextContainer}>
                  <Text style={[menuStyles.menuItemText, menuStyles.menuItemTextSpecial]}>Déconnexion</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    </>
  );
};

export default memo(MenuBurger);
