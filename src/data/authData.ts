// Données/Config d'authentification (PIN)
// Centralise la vérification pour pouvoir changer la règle sans toucher l'UI

export const AUTH_PIN = '1234';

export const isValidPin = (code: string): boolean => code === AUTH_PIN;
