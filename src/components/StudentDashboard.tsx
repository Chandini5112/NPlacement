import React, { useState } from 'react';
import { useStore } from '../lib/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Briefcase, CheckCircle, Clock, User, FileText, Search, MapPin, DollarSign, AlertCircle } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Application, StudentProfile, ApplicationStatus } from '../types';

export const StudentDashboard: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const { user } = useAuth();
  const { jobs, applications, profiles, saveProfiles, saveApplications } = useStore();
  
  const profile = profiles.find(p => p.userId === user?.id);
  const myApplications = applications.filter(app => app.studentId === user?.id);

  const [editProfile, setEditProfile] = useState<Partial<StudentProfile>>(profile || {
    userId: user?.id,
    rollNumber: user?.rollNumber || '',
    department: '',
    cgpa: 0,
    backlogs: 0,
    passingYear: 2026,
    skills: [],
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfiles = profiles.filter(p => p.userId !== user?.id);
    saveProfiles([...updatedProfiles, editProfile as StudentProfile]);
    alert('Profile updated successfully!');
  };

  const isEligible = (job: any) => {
    if (!profile) return false;
    const meetsCGPA = profile.cgpa >= job.criteria.minCGPA;
    const meetsBacklogs = profile.backlogs <= job.criteria.maxBacklogs;
    const meetsDept = job.criteria.departments.length === 0 || job.criteria.departments.includes(profile.department);
    const meetsYear = profile.passingYear === job.criteria.passingYear;
    return meetsCGPA && meetsBacklogs && meetsDept && meetsYear;
  };

  const handleApply = (jobId: string) => {
    if (myApplications.find(app => app.jobId === jobId)) {
      alert('You have already applied for this job.');
      return;
    }
    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId,
      studentId: user?.id || '',
      status: 'Applied',
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveApplications([...applications, newApp]);
    alert('Application submitted successfully!');
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'Selected': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      case 'Applied': return 'bg-blue-100 text-blue-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.name}</h1>
        
        {!profile && (
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4 flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-800">Complete your profile to see eligible jobs</p>
              </div>
              <Button size="sm" variant="outline" className="border-amber-300 text-amber-800 hover:bg-amber-100">
                Go to Profile
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Applications</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myApplications.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eligible Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {jobs.filter(isEligible).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium text-muted-foreground">
                {myApplications.find(a => a.status === 'Selected') ? 'Placed! 🎉' : 'Searching...'}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myApplications.map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  return (
                    <TableRow key={app.id}>
                      <TableCell className="font-medium">{job?.companyName}</TableCell>
                      <TableCell>{job?.role}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(app.status)}>
                          {app.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(app.updatedAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  );
                })}
                {myApplications.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                      You haven't applied to any jobs yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === 'jobs') {
    const eligibleJobs = jobs.filter(isEligible);
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Available Jobs</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Search className="h-4 w-4" />
            <span>Showing jobs matching your profile</span>
          </div>
        </div>

        {!profile && (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed">
            <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">Profile Incomplete</h3>
            <p className="text-muted-foreground mb-4">You need to complete your profile to see eligible jobs.</p>
            <Button onClick={() => {}}>Complete Profile</Button>
          </div>
        )}

        {profile && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {eligibleJobs.map(job => {
              const hasApplied = myApplications.some(app => app.jobId === job.id);
              return (
                <Card key={job.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                        {job.companyName}
                      </Badge>
                      <div className="flex items-center text-xs font-medium text-green-600">
                        <DollarSign className="h-3 w-3 mr-0.5" />
                        {job.salary}
                      </div>
                    </div>
                    <CardTitle className="text-xl">{job.role}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {job.description}
                    </p>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Requirements</p>
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant="outline" className="text-[10px]">Min {job.criteria.minCGPA} CGPA</Badge>
                        <Badge variant="outline" className="text-[10px]">Max {job.criteria.maxBacklogs} Backlogs</Badge>
                        {job.criteria.skills.map(skill => (
                          <Badge key={skill} variant="outline" className="text-[10px]">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t pt-4">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        Ends {new Date(job.deadline).toLocaleDateString()}
                      </div>
                      <Button 
                        size="sm" 
                        disabled={hasApplied}
                        onClick={() => handleApply(job.id)}
                      >
                        {hasApplied ? 'Applied' : 'Apply Now'}
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
            {eligibleJobs.length === 0 && (
              <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed">
                <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No eligible jobs found</h3>
                <p className="text-muted-foreground">Try updating your skills or check back later.</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'profile') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <Card>
          <CardHeader>
            <CardTitle>Academic Details</CardTitle>
            <CardDescription>Keep your profile updated to see relevant job opportunities.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSaveProfile}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Roll Number</Label>
                  <Input disabled value={editProfile.rollNumber} />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select 
                    value={editProfile.department} 
                    onValueChange={v => setEditProfile({...editProfile, department: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Information Technology">Information Technology</SelectItem>
                      <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                      <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>CGPA</Label>
                  <Input 
                    type="number" 
                    step="0.01" 
                    value={editProfile.cgpa} 
                    onChange={e => setEditProfile({...editProfile, cgpa: parseFloat(e.target.value)})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Backlogs</Label>
                  <Input 
                    type="number" 
                    value={editProfile.backlogs} 
                    onChange={e => setEditProfile({...editProfile, backlogs: parseInt(e.target.value)})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Passing Year</Label>
                  <Input 
                    type="number" 
                    value={editProfile.passingYear} 
                    onChange={e => setEditProfile({...editProfile, passingYear: parseInt(e.target.value)})} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Skills (Comma separated)</Label>
                <Input 
                  placeholder="React, Java, Python" 
                  value={editProfile.skills?.join(', ')} 
                  onChange={e => setEditProfile({...editProfile, skills: e.target.value.split(',').map(s => s.trim())})} 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">Save Profile</Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }

  return null;
};
