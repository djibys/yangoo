import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Profile from '../models/Profile.js';
import History from '../models/History.js';
import Route from '../models/Route.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/yangoo';

const sampleProfile = {
  name: 'Utilisateur Test',
  phone: '+221771234567',
  email: 'test@yangoo.sn',
  pin: '1234',
  avatarUrl: ''
};

const sampleHistories = [
  {
    adresse: "Place de l'Indépendance",
    ville: 'Plateau, Dakar',
    temps: 'Il y a 2h'
  },
  {
    adresse: 'Marché Sandaga',
    ville: 'Médina, Dakar',
    temps: 'Hier'
  },
  {
    adresse: 'Aéroport International Blaise Diagne',
    ville: 'Diass',
    temps: 'Il y a 3 jours'
  },
  {
    adresse: 'Université Cheikh Anta Diop',
    ville: 'Fann, Dakar',
    temps: 'Il y a 1 semaine'
  }
];

const sampleRoutes = [
  {
    from: 'Thiaroye Sur Mer',
    to: 'Université Cheikh Anta Diop'
  },
  {
    from: 'Guédiawaye',
    to: "Place de l'Obélisque"
  },
  {
    from: 'Parcelles Assainies',
    to: 'Marché Kermel'
  },
  {
    from: 'Rufisque',
    to: 'Plateau, Dakar'
  }
];

async function seed() {
  try {
    console.log('[seed] Connexion à MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('[seed] Connecté à MongoDB');

    // Nettoyer les collections existantes (optionnel - commenter si tu veux garder les données)
    console.log('[seed] Nettoyage des collections...');
    await Profile.deleteMany({});
    await History.deleteMany({});
    await Route.deleteMany({});
    console.log('[seed] Collections nettoyées');

    // Créer le profil
    console.log('[seed] Création du profil...');
    const profile = await Profile.create(sampleProfile);
    console.log(`[seed] ✅ Profil créé: ${profile.name}`);

    // Créer les historiques
    console.log('[seed] Création des historiques...');
    const histories = await History.insertMany(sampleHistories);
    console.log(`[seed] ✅ ${histories.length} historiques créés`);

    // Créer les routes
    console.log('[seed] Création des routes...');
    const routes = await Route.insertMany(sampleRoutes);
    console.log(`[seed] ✅ ${routes.length} routes créées`);

    console.log('[seed] ✅ Seed terminé avec succès!');
    console.log('\n📊 Résumé:');
    console.log(`   - Profil: ${profile.name} (PIN: ${profile.pin})`);
    console.log(`   - Historiques: ${histories.length} éléments`);
    console.log(`   - Routes: ${routes.length} éléments`);
    console.log('\n🔄 Relance l\'app pour voir les données\n');

    process.exit(0);
  } catch (error) {
    console.error('[seed] ❌ Erreur:', error);
    process.exit(1);
  }
}

seed();
