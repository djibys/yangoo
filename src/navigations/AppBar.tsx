import React, { memo } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import { appBarStyles } from '../styles/appBarStyles';

interface AppBarProps {
  onMenuPress: () => void;
  onLogoPress: () => void;
  onLogout?: () => void;
}

const AppBar: React.FC<AppBarProps> = ({ onMenuPress, onLogoPress, onLogout }) => {
  return (
    <View style={appBarStyles.appBar}>
      <TouchableOpacity onPress={onLogoPress} style={appBarStyles.logoButton}>
        <Image 
          source={require('../../assets/yango.jpg')} 
          style={appBarStyles.logoImage}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <View style={appBarStyles.rightActions}>
        {onLogout && (
          <TouchableOpacity onPress={onLogout} style={appBarStyles.logoutButton} accessibilityRole="button" accessibilityLabel="Se déconnecter">
            <Text style={appBarStyles.logoutIcon}>🔓</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={onMenuPress} style={appBarStyles.menuButton}>
          <Text style={appBarStyles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(AppBar);
