export type UserProfile = {
  name: string;
  phone: string;
  avatarUrl?: string;
  pin?: string; // code PIN (4 chiffres)
};

export const defaultProfile: UserProfile = {
  name: 'SENE✓',
  phone: '+221774962502',
  avatarUrl: undefined,
  pin: undefined,
};
