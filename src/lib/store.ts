import { User, Job, Application, StudentProfile, Role } from '../types';

// Initial Mock Data
const INITIAL_USERS: User[] = [
  { id: 'admin-1', email: 'admin@college.edu', name: 'System Admin', role: 'ADMIN' },
  { id: 'tpo-1', email: 'tpo@college.edu', name: 'John TPO', role: 'TPO' },
  { id: 'student-1', email: 'student@college.edu', name: 'Alice Smith', role: 'STUDENT', rollNumber: 'CS101' },
];

const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    companyName: 'TechCorp',
    role: 'Software Engineer',
    description: 'Looking for talented developers.',
    salary: '12 LPA',
    location: 'Bangalore',
    deadline: '2026-05-01',
    criteria: {
      departments: ['Computer Science', 'Information Technology'],
      minCGPA: 7.5,
      maxBacklogs: 0,
      passingYear: 2026,
      skills: ['React', 'Node.js', 'TypeScript'],
    },
    createdAt: new Date().toISOString(),
    createdBy: 'tpo-1',
  },
];

const INITIAL_PROFILES: StudentProfile[] = [
  {
    userId: 'student-1',
    rollNumber: 'CS101',
    department: 'Computer Science',
    cgpa: 8.5,
    backlogs: 0,
    passingYear: 2026,
    skills: ['React', 'JavaScript'],
  },
];

const INITIAL_APPLICATIONS: Application[] = [];

export const getStorage = <T>(key: string, initial: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : initial;
};

export const setStorage = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const useStore = () => {
  const users = getStorage<User[]>('users', INITIAL_USERS);
  const jobs = getStorage<Job[]>('jobs', INITIAL_JOBS);
  const profiles = getStorage<StudentProfile[]>('profiles', INITIAL_PROFILES);
  const applications = getStorage<Application[]>('applications', INITIAL_APPLICATIONS);

  return {
    users,
    jobs,
    profiles,
    applications,
    saveUsers: (data: User[]) => setStorage('users', data),
    saveJobs: (data: Job[]) => setStorage('jobs', data),
    saveProfiles: (data: StudentProfile[]) => setStorage('profiles', data),
    saveApplications: (data: Application[]) => setStorage('applications', data),
  };
};
