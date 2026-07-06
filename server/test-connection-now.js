import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

console.log('🔍 Testing MongoDB Connection...');
console.log('URI:', MONGO_URI ? 'Found' : 'Missing');

async function testConnection() {
  try {
    console.log('⏳ Connecting to MongoDB Atlas...');
    
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000
    });
    
    console.log('✅ MongoDB Atlas connected successfully!');
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📊 Found ${collections.length} collections`);
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed successfully!');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('🔑 Authentication issue - check username/password');
    } else if (error.message.includes('network')) {
      console.log('🌐 Network issue - check internet connection');
    } else if (error.message.includes('timeout')) {
      console.log('⏰ Timeout issue - server may be slow');
    }
    
    process.exit(1);
  }
}

testConnection();