import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const ATLAS_URI = process.env.MONGO_URI || "mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true&w=majority&appName=Cluster0";

export async function connectDb() {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    await mongoose.connect(ATLAS_URI, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      bufferCommands: false
    });
    console.log('✅ MongoDB Atlas connected successfully');
  } catch (error) {
    console.error('❌ MongoDB Atlas connection failed:', error.message);
    
    if (error.message.includes('IP')) {
      console.log('🔧 Fix: Add 0.0.0.0/0 to IP whitelist at https://cloud.mongodb.com');
    }
    if (error.message.includes('authentication')) {
      console.log('🔧 Fix: Check username/password in connection string');
    }
    
    throw error;
  }
}

export default mongoose;