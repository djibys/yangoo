import { ImageSourcePropType } from 'react-native';

export interface Banner {
  id: number;
  image: ImageSourcePropType;
  titre: string;
  sousTitre?: string;
}

export const photoData: Banner[] = [
  {
    id: 1,
    image: require('../../assets/decouvrer.jpg'),
    titre: "",
  },
  {
    id: 2,
    image: require('../../assets/renter.jpg'),
    titre: '',
    sousTitre: '',
  },
  {
    id: 3,
    image: require('../../assets/besoin.jpg'),
    titre: '',
  },
  {
    id: 4,
    image: require('../../assets/exp.jpg'),
    titre: "",
  },
  {
    id: 5,
    image: require('../../assets/Food.jpg'),
    titre: '',
  },
];
