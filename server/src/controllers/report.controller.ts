import { Request, Response } from 'express';
import { getDb } from '../config/db';

export const getPlacementStats = async (req: Request, res: Response) => {
  const db = await getDb();
  
  const totalStudents = db.data.users.filter(u => u.role === 'STUDENT').length;
  const totalPlaced = db.data.applications.filter(a => a.status === 'Selected').length;
  const totalJobs = db.data.jobs.length;
  
  // Department-wise stats
  const deptStats: Record<string, { total: number, placed: number }> = {};
  db.data.profiles.forEach(p => {
    if (!deptStats[p.department]) deptStats[p.department] = { total: 0, placed: 0 };
    deptStats[p.department].total++;
    const isPlaced = db.data.applications.some(a => a.studentId === p.userId && a.status === 'Selected');
    if (isPlaced) deptStats[p.department].placed++;
  });

  res.json({
    totalStudents,
    totalPlaced,
    totalJobs,
    deptStats
  });
};

export const getJobReport = async (req: Request, res: Response) => {
  const { jobId } = req.params;
  const db = await getDb();
  
  const job = db.data.jobs.find(j => j.id === jobId);
  const apps = db.data.applications.filter(a => a.jobId === jobId);
  
  const report = apps.map(app => {
    const student = db.data.users.find(u => u.id === app.studentId);
    const profile = db.data.profiles.find(p => p.userId === app.studentId);
    return {
      studentName: student?.name,
      rollNumber: profile?.rollNumber,
      department: profile?.department,
      cgpa: profile?.cgpa,
      status: app.status,
      appliedAt: app.appliedAt
    };
  });

  res.json({ job, report });
};
