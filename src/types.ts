
export type Role = 'ADMIN' | 'TPO' | 'STUDENT';

export type ApplicationStatus = 'Applied' | 'Shortlisted' | 'Test Round' | 'Interview' | 'Selected' | 'Rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  rollNumber?: string; // Only for students
}

export interface Job {
  id: string;
  companyName: string;
  role: string;
  description: string;
  salary: string;
  location: string;
  deadline: string;
  criteria: {
    departments: string[];
    minCGPA: number;
    maxBacklogs: number;
    passingYear: number;
    skills: string[];
  };
  createdAt: string;
  createdBy: string; // TPO ID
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

export interface Application {
  id: string;
  jobId: string;
  studentId: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  feedback?: string;
}
