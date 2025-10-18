import React, { useEffect, useRef } from 'react';
import { View, Image, Text, Animated, Easing, StyleSheet } from 'react-native';
import { colors, spacing, radii } from '../styles/theme';

const Splash: React.FC = () => {
  // Animation indéterminée de la barre de progression
  const translateX = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(translateX, {
          toValue: 100,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: -100,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [translateX]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/yango.jpg')} style={styles.logo} />
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressThumb, { transform: [{ translateX }] }]} />
      </View>
      <Text style={styles.hint}>Chargement...</Text>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  logo: {
    width: 180,
    height: 80,
    marginBottom: spacing.lg,
    resizeMode: 'contain',
  },
  progressTrack: {
    width: '80%',
    height: 8,
    backgroundColor: colors.subtleBg,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  progressThumb: {
    width: '40%',
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
  },
  hint: {
    marginTop: spacing.sm,
    color: colors.textMuted,
  },
});
