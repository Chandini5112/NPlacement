import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDb } from '../config/db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const register = async (req: Request, res: Response) => {
  const { email, password, name, role, rollNumber } = req.body;
  const db = await getDb();

  const existingUser = db.data.users.find(u => u.email === email || (rollNumber && u.rollNumber === rollNumber));
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: Date.now().toString(),
    email,
    password: hashedPassword,
    name,
    role,
    rollNumber,
    createdAt: new Date().toISOString()
  };

  db.data.users.push(newUser);
  await db.write();

  res.status(201).json({ message: 'User registered successfully' });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const db = await getDb();

  const user = db.data.users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password!))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '1d' });

  res.cookie('token', token, { 
    httpOnly: true, 
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: 'none',
    secure: true
  });
  res.json({ user: { id: user.id, name: user.name, role: user.role, email: user.email } });
};

export const logout = (req: Request, res: Response) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
};

export const getMe = async (req: any, res: Response) => {
  const db = await getDb();
  const user = db.data.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ user: { id: user.id, name: user.name, role: user.role, email: user.email } });
};
