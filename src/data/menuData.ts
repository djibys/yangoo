export interface MenuItem {
  id: number;
  icon: string;
  titre: string;
  sousTitre?: string;
  hasArrow: boolean;
  isSpecial?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    icon: '💳',
    titre: 'moyen de payement',
    sousTitre: 'wave, carte bancaire',
    hasArrow: true,
  },
  {
    id: 2,
    icon: '🎁',
    titre: 'cadeaux et promo',
    sousTitre: 'Enter promo code',
    hasArrow: true,
  },
  {
    id: 3,
    icon: '📋',
    titre: 'historique',
    hasArrow: true,
  },
  {
    id: 4,
    icon: '📍',
    titre: 'lieux favoris',
    hasArrow: true,
  },
  {
    id: 5,
    icon: '💬',
    titre: 'Support',
    hasArrow: true,
  },
  {
    id: 6,
    icon: '🚗',
    titre: 'conducteur',
    hasArrow: true,
    isSpecial: false,
  },
  {
    id: 7,
    icon: '🛡️',
    titre: 'Safety',
    hasArrow: true,
  },
  {
    id: 8,
    icon: '⚙️',
    titre: 'paramètres',
    hasArrow: true,
  },
  {
    id: 9,
    icon: 'ℹ️',
    titre: 'Information',
    hasArrow: true,
  },
];
