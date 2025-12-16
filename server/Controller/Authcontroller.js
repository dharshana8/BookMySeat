import User from '../Model/Usermodel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

export async function signup(req, res){
  const { name, email, password } = req.body;
  if(!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  if(typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Invalid input types' });
  }
  if(password.length < 6) return res.status(400).json({ message: 'Password too short' });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)) return res.status(400).json({ message: 'Invalid email format' });
  try{
    const exists = await User.findOne({ email: email.toLowerCase() });
    if(exists) return res.status(400).json({ message: 'Email exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), password: hashed });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    return res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
  }catch(err){
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req, res){
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({ message: 'Missing fields' });
  if(typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Invalid input types' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)) return res.status(400).json({ message: 'Invalid email format' });
  try{
    const user = await User.findOne({ email: email.toLowerCase() });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
    return res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
  }catch(err){
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}
