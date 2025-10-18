import { StyleSheet } from 'react-native';

/**
 * Styles pour la page Home
 */
export const homeStyles = StyleSheet.create({
  // ========== CONTENEUR PRINCIPAL ==========
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
  },

  // ========== GRILLE DES CARTES ==========
  groupesWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    marginTop: 10,
  },
  groupeContainer: {
    width: '40%',
    padding: 5,
  },
  grille: {
    flexDirection: 'column',
    padding: 5,
  },
  carteWrapper: {
    width: '100%',
    marginVertical: '5%',
    alignItems: 'center',
  },
  carteImage: {
    width: 110,
    height: 110,
    marginBottom: -5,
  },
  carteTitre: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: -25,
    marginBottom: -25,
    textAlign: 'center',
  },
  carteLargeWrapper: {
    width: '100%',
    marginVertical: '5%',
    alignItems: 'center',
    height: 'auto',
  },
  carteLargeImage: {
    width: 150,
    height: 280,
    marginBottom: -50,
    marginTop: -33,
  },

  // ========== BARRE DE RECHERCHE ==========
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d3d3d3',
    borderRadius: 25,
    marginTop: 10,
    marginHorizontal: 10,
    paddingHorizontal: 15,
    height: 50,
  },
  searchIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  searchArrow: {
    fontSize: 24,
    marginLeft: 10,
    color: '#666',
  },

  // ========== SECTION HISTORIQUE ==========
  historiqueSection: {
    backgroundColor: '#fff',
    marginTop: 15,
    marginHorizontal: 10,
    borderRadius: 10,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historiqueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historiqueIconContainer: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historiqueIcon: {
    fontSize: 18,
  },
  historiqueTextContainer: {
    flex: 1,
  },
  historiqueAdresse: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  historiqueVille: {
    fontSize: 12,
    color: '#999',
  },
  historiqueTemps: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },

  // ========== SECTION BANNIÈRES ==========
 
  bannersSection: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 72,
  },
  bannerCardLarge: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 12,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    paddingTop: 20,
    backgroundColor: '',
    justifyContent: 'flex-start',
  },
  bannerTitre: {
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 8,
    lineHeight: 26,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  bannerSousTitre: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    opacity: 0.95,
  },

  // ========== COMPOSITION SPÉCIALE (1 grande gauche + 2 petites droites) ==========
  bannerRowSplit: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 4,
  },
  bannerCardSplitLeft: {
    width: '50%',
    aspectRatio: 0.82,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  bannerSplitRight: {
    width: '47%',
    justifyContent: 'space-between',
  },
  bannerCardSmall: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  
  // ========== VOTRE POSITION (Bouton) ==========
  positionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  positionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  positionButtonChevron: {
    fontSize: 20,
    color: '#111',
    marginLeft: 2,
  },

  // ========== Bottom Sheet ==========
  bottomSheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  bottomSheetContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111',
    letterSpacing: 0.5,
    marginBottom: 12,
  },

  // Map preview card
  mapCard: {
    height: 140,
    borderRadius: 12,
    backgroundColor: '#eef0ea',
    overflow: 'hidden',
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ff5a5f',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  mapIcon: {
    fontSize: 26,
    color: '#fff',
  },

  locationTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111',
    marginTop: 6,
  },
  locationSubtitle: {
    fontSize: 13,
    color: '#7a7a7a',
    marginBottom: 6,
  },

  sheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  sheetItemIcon: {
    width: 28,
    textAlign: 'center',
    marginRight: 10,
    fontSize: 16,
  },
  sheetItemText: {
    flex: 1,
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
  sheetChevron: {
    fontSize: 20,
    color: '#9a9a9a',
  },
  
});
