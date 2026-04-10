import { Request, Response } from 'express';
import { getDb } from '../config/db';

export const createJob = async (req: any, res: Response) => {
  const db = await getDb();
  const job = {
    ...req.body,
    id: Date.now().toString(),
    createdBy: req.user.id,
    createdAt: new Date().toISOString()
  };

  db.data.jobs.push(job);
  await db.write();
  res.status(201).json(job);
};

/**
 * getEligibleJobs: Filters jobs based on student profile.
 * This ensures students only see jobs they are qualified for.
 * Logic: CGPA >= minCGPA, Backlogs <= maxBacklogs, Matching Dept, Matching Year.
 */
export const getEligibleJobs = async (req: any, res: Response) => {
  const db = await getDb();
  const profile = db.data.profiles.find(p => p.userId === req.user.id);

  if (!profile) {
    // If profile is not complete, return empty list (or prompt to complete profile)
    return res.json([]); 
  }

  const eligibleJobs = db.data.jobs.filter(job => {
    // Only show published jobs
    if (job.status !== 'PUBLISHED') return false;
    
    // Eligibility Logic
    const meetsCGPA = profile.cgpa >= job.criteria.minCGPA;
    const meetsBacklogs = profile.backlogs <= job.criteria.maxBacklogs;
    const meetsDept = job.criteria.departments.length === 0 || job.criteria.departments.includes(profile.department);
    const meetsYear = profile.passingYear === job.criteria.passingYear;
    
    return meetsCGPA && meetsBacklogs && meetsDept && meetsYear;
  });

  res.json(eligibleJobs);
};

export const getAllJobs = async (req: Request, res: Response) => {
  const db = await getDb();
  res.json(db.data.jobs);
};

export const updateJob = async (req: Request, res: Response) => {
  const { id } = req.params;
  const db = await getDb();
  const index = db.data.jobs.findIndex(j => j.id === id);
  if (index === -1) return res.status(404).json({ message: 'Job not found' });

  db.data.jobs[index] = { ...db.data.jobs[index], ...req.body };
  await db.write();
  res.json(db.data.jobs[index]);
};

export const deleteJob = async (req: Request, res: Response) => {
  const { id } = req.params;
  const db = await getDb();
  db.data.jobs = db.data.jobs.filter(j => j.id !== id);
  await db.write();
  res.json({ message: 'Job deleted' });
};
