import { StyleSheet } from 'react-native';

/**
 * Styles pour l'AppBar (Barre de navigation en haut)
 */
export const appBarStyles = StyleSheet.create({
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingTop: 5,
    backgroundColor: '#fff',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  menuButton: {
    padding: 5,
  },
  menuIcon: {
    fontSize: 40,
    color: '#333',
    fontWeight: 'bold',
  },
  logoButton: {
    padding: 5,
  },
  logoImage: {
    width: 70,
    height: 70,
  },
  // Bouton de déconnexion à droite de l'AppBar
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  logoutText: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutIcon: {
    fontSize: 18,
    color: '#111827',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
