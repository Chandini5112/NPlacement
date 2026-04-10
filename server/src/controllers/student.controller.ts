import { Request, Response } from 'express';
import { getDb } from '../config/db';

export const getProfile = async (req: any, res: Response) => {
  const db = await getDb();
  const profile = db.data.profiles.find(p => p.userId === req.user.id);
  res.json(profile || null);
};

export const updateProfile = async (req: any, res: Response) => {
  const db = await getDb();
  const index = db.data.profiles.findIndex(p => p.userId === req.user.id);
  
  const profileData = {
    ...req.body,
    userId: req.user.id
  };

  if (index === -1) {
    db.data.profiles.push(profileData);
  } else {
    db.data.profiles[index] = profileData;
  }

  await db.write();
  res.json(profileData);
};

export const getAllStudents = async (req: Request, res: Response) => {
  const db = await getDb();
  const students = db.data.users.filter(u => u.role === 'STUDENT');
  res.json(students);
};
