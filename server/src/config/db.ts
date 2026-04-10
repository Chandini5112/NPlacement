import { JSONFilePreset } from 'lowdb/node';
import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'ADMIN' | 'TPO' | 'STUDENT';
  rollNumber?: string;
  createdAt: string;
}

export interface StudentProfile {
  userId: string;
  rollNumber: string;
  department: string;
  cgpa: number;
  backlogs: number;
  passingYear: number;
  skills: string[];
  resumeUrl?: string;
}

export interface Job {
  id: string;
  companyName: string;
  role: string;
  jobType: 'On-Campus' | 'Off-Campus' | 'Internship' | 'Full-Time';
  salaryPackage: string;
  location: string;
  venue?: string;
  jobDescription: string;
  externalRegistrationLink?: string;
  applicationDeadline: string;
  criteria: {
    departments: string[];
    minCGPA: number;
    maxBacklogs: number;
    passingYear: number;
    skills: string[];
    resumeRequired: boolean;
    onlyUnplacedStudents: boolean;
  };
  selectionRounds: string[];
  settings: {
    allowSingleApplication: boolean;
    mandatoryAttendance: boolean;
  };
  notes: {
    studentInstructions?: string;
    tpoNotes?: string;
    documentsToCarry?: string;
  };
  status: 'DRAFT' | 'PUBLISHED' | 'CLOSED';
  createdBy: string;
  createdAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  studentId: string;
  status: 'Applied' | 'Shortlisted' | 'Test Round' | 'Interview' | 'Selected' | 'Rejected';
  appliedAt: string;
  updatedAt: string;
}

export interface Data {
  users: User[];
  profiles: StudentProfile[];
  jobs: Job[];
  applications: Application[];
}

const defaultData: Data = {
  users: [
    {
      id: 'admin-1',
      email: 'admin@college.edu',
      password: bcrypt.hashSync('password', 10),
      name: 'System Admin',
      role: 'ADMIN',
      createdAt: new Date().toISOString()
    }
  ],
  profiles: [],
  jobs: [],
  applications: []
};

export const getDb = async () => {
  const db = await JSONFilePreset<Data>('db.json', defaultData);
  return db;
};
