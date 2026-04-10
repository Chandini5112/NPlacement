import { Request, Response } from 'express';
import { getDb } from '../config/db';
import bcrypt from 'bcryptjs';

export const createTPO = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const db = await getDb();

  const existing = db.data.users.find(u => u.email === email);
  if (existing) return res.status(400).json({ message: 'Email already in use' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const tpo = {
    id: Date.now().toString(),
    name,
    email,
    password: hashedPassword,
    role: 'TPO' as const,
    createdAt: new Date().toISOString()
  };

  db.data.users.push(tpo);
  await db.write();
  res.status(201).json({ message: 'TPO created successfully' });
};

export const getAllTPOs = async (req: Request, res: Response) => {
  const db = await getDb();
  const tpos = db.data.users.filter(u => u.role === 'TPO');
  res.json(tpos);
};

export const deleteTPO = async (req: Request, res: Response) => {
  const { id } = req.params;
  const db = await getDb();
  db.data.users = db.data.users.filter(u => u.id !== id);
  await db.write();
  res.json({ message: 'TPO deleted' });
};
