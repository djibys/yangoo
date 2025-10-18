import React, { memo } from 'react';
import { Image, ImageSourcePropType, Text, TouchableOpacity, View, ViewStyle, StyleProp } from 'react-native';
import { homeStyles } from '../styles/homeStyles';

interface BannerCardProps {
  image: ImageSourcePropType;
  title: string;
  subtitle?: string;
  containerStyle?: StyleProp<ViewStyle>;
  smallText?: boolean; // utilise variantes compactes si true
  onPress?: () => void;
  accessibilityLabel?: string;
}

const BannerCardComponent: React.FC<BannerCardProps> = ({
  image,
  title,
  subtitle,
  containerStyle,
  smallText = false,
  onPress,
  accessibilityLabel,
}) => {
  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
    >
      <Image source={image} style={homeStyles.bannerImage} resizeMode="cover" />
      <View style={homeStyles.bannerOverlay}>
        <Text
          style={homeStyles.bannerTitre}
          numberOfLines={smallText ? 1 : 2}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
        {!!subtitle && (
          <Text
            style={homeStyles.bannerSousTitre}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {subtitle}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

// Memo pour éviter les re-renders inutiles si props inchangées
export const BannerCard = memo(BannerCardComponent);
