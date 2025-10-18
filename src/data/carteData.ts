import { ImageSourcePropType } from 'react-native';

// ===== Sauvegarde des trajets recherchés depuis PositionScreen =====
export interface SavedRoute {
  id: number;
  from: string;
  to: string;
  createdAt: number;
}

export const savedRoutes: SavedRoute[] = [];

export const addSavedRoute = (from: string, to: string): SavedRoute => {
  const nextId = (savedRoutes[0]?.id || 0) + 1; // id croissant pour mise en tête
  const entry: SavedRoute = { id: nextId, from, to, createdAt: Date.now() };
  savedRoutes.unshift(entry);
  return entry;
};

export interface Carte {
  image: ImageSourcePropType;
  titre: string;
  description: string;
}

// Toutes les cartes de la page Home
export const carteHome: Carte[] = [
  {
    image: require('../../assets/velot.jpg'),
    titre: 'livraison',
    description: 'livraison',
  },
  {
    image: require('../../assets/Cargo.png'),
    titre: 'Cargo',
    description: 'Transport de marchandises',
  },
  {
    image: require('../../assets/Navigation.png'),
    titre: 'Navigation',
    description: 'Trouver votre chemin',
  },
  {
    image: require('../../assets/Food.jpg'),
    titre: 'Repas',
    description: 'Commander à manger',
  },
  {
    image: require('../../assets/ride.jpg'),
    titre: 'Course',
    description: 'Réserver un trajet',
  },
];