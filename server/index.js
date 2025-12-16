import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDb } from './Db/Db.js';
import authRoutes from './Routes/Authroute.js';
import busRoutes from './Routes/Busroute.js';
import User from './Model/Usermodel.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/buses', busRoutes);

app.get('/', (req,res)=> res.json({ ok:true }));

async function seedData(){
  try{
    const admin = await User.findOne({ email: 'admin@bookmyseat.com' });
    if(!admin){
      const hashed = await bcrypt.hash('admin123', 10);
      await User.create({ name:'System Admin', email:'admin@bookmyseat.com', password:hashed, role:'admin' });
      console.log('Admin user created');
    }
    const demo = await User.findOne({ email: 'user@demo.com' });
    if(!demo){
      const hashed = await bcrypt.hash('user123', 10);
      await User.create({ name:'Demo User', email:'user@demo.com', password:hashed, role:'user' });
      console.log('Demo user created');
    }
  }catch(err){
    console.error('Seeding failed:', err);
  }
}

async function start(){
  try{
    await connectDb();
    await seedData();
    
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }catch(err){
    console.error('Server failed to start:', err);
    process.exit(1);
  }
}

start();
