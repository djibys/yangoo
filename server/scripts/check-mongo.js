import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/yangoo';

async function checkMongo() {
  console.log('🔍 Vérification de la connexion MongoDB...');
  console.log(`📍 URI: ${MONGO_URI}`);
  
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB est accessible');
    console.log(`📊 Base de données: ${mongoose.connection.db.databaseName}`);
    
    // Lister les collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📁 Collections (${collections.length}):`);
    collections.forEach(col => {
      console.log(`   - ${col.name}`);
    });
    
    // Compter les documents
    console.log('\n📈 Statistiques:');
    for (const col of collections) {
      const count = await mongoose.connection.db.collection(col.name).countDocuments();
      console.log(`   - ${col.name}: ${count} documents`);
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Tout est OK! Le serveur peut démarrer.');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Impossible de se connecter à MongoDB');
    console.error(`💡 Erreur: ${error.message}`);
    console.log('\n🔧 Solutions possibles:');
    console.log('   1. Vérifier que MongoDB est démarré:');
    console.log('      Get-Service -Name MongoDB');
    console.log('      Start-Service -Name MongoDB');
    console.log('   2. Vérifier l\'URI dans .env:');
    console.log(`      MONGO_URI=${MONGO_URI}`);
    console.log('   3. Tester avec mongosh:');
    console.log(`      mongosh "${MONGO_URI}"`);
    
    process.exit(1);
  }
}

checkMongo();
