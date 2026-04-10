import { Request, Response } from 'express';
import { getDb } from '../config/db';

/**
 * applyForJob: Handles job application logic.
 * Enforces:
 * 1. Duplicate application prevention (Database-level check).
 * 2. Backend eligibility verification (CGPA, Backlogs, Dept, Year).
 */
export const applyForJob = async (req: any, res: Response) => {
  const { jobId } = req.body;
  const db = await getDb();

  // 1. BLOCK DUPLICATE APPLICATIONS: Check if the student has already applied for this job
  const existing = db.data.applications.find(a => a.jobId === jobId && a.studentId === req.user.id);
  if (existing) return res.status(400).json({ message: 'Error: You have already applied for this job.' });

  // Fetch job and student profile for eligibility check
  const job = db.data.jobs.find(j => j.id === jobId);
  const profile = db.data.profiles.find(p => p.userId === req.user.id);

  if (!job || !profile) return res.status(404).json({ message: 'Job or Profile not found' });

  // 2. BACKEND ELIGIBILITY ENFORCEMENT:
  // We re-verify eligibility on the server to prevent unauthorized API calls
  const meetsCGPA = profile.cgpa >= job.criteria.minCGPA;
  const meetsBacklogs = profile.backlogs <= job.criteria.maxBacklogs;
  const meetsDept = job.criteria.departments.length === 0 || job.criteria.departments.includes(profile.department);
  const meetsYear = profile.passingYear === job.criteria.passingYear;

  if (!(meetsCGPA && meetsBacklogs && meetsDept && meetsYear)) {
    return res.status(403).json({ message: 'Access Denied: You do not meet the eligibility criteria for this job.' });
  }

  // Create new application record
  const application = {
    id: Date.now().toString(),
    jobId,
    studentId: req.user.id,
    status: 'Applied',
    appliedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.data.applications.push(application as any);
  await db.write();
  res.status(201).json(application);
};

export const getMyApplications = async (req: any, res: Response) => {
  const db = await getDb();
  const myApps = db.data.applications.filter(a => a.studentId === req.user.id);
  res.json(myApps);
};

export const getJobApplications = async (req: Request, res: Response) => {
  const { jobId } = req.params;
  const db = await getDb();
  const apps = db.data.applications.filter(a => a.jobId === jobId);
  res.json(apps);
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = await getDb();
  const index = db.data.applications.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ message: 'Application not found' });

  db.data.applications[index].status = status;
  db.data.applications[index].updatedAt = new Date().toISOString();
  await db.write();
  res.json(db.data.applications[index]);
};
