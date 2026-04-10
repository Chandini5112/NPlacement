import React, { useState } from 'react';
import { useStore } from '../lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Briefcase, Users, CheckCircle, XCircle, Clock, Plus, Download, Filter } from 'lucide-react';
import { exportToCSV } from '../lib/csv';
import { Job, Application, ApplicationStatus } from '../types';
import { useAuth } from './AuthContext';

export const TPODashboard: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  const { user } = useAuth();
  const { jobs, applications, users, profiles, saveJobs, saveApplications } = useStore();
  const [isJobDialogOpen, setIsJobDialogOpen] = useState(false);
  const [newJob, setNewJob] = useState<Partial<Job>>({
    companyName: '',
    role: '',
    description: '',
    salary: '',
    location: '',
    deadline: '',
    criteria: {
      departments: [],
      minCGPA: 0,
      maxBacklogs: 0,
      passingYear: new Date().getFullYear(),
      skills: [],
    }
  });

  const myJobs = jobs.filter(j => j.createdBy === user?.id);
  const myApplications = applications.filter(app => jobs.find(j => j.id === app.jobId && j.createdBy === user?.id));

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    const job: Job = {
      ...(newJob as Job),
      id: `job-${Date.now()}`,
      createdAt: new Date().toISOString(),
      createdBy: user?.id || '',
    };
    saveJobs([...jobs, job]);
    setIsJobDialogOpen(false);
    setNewJob({
      companyName: '',
      role: '',
      description: '',
      salary: '',
      location: '',
      deadline: '',
      criteria: { departments: [], minCGPA: 0, maxBacklogs: 0, passingYear: 2026, skills: [] }
    });
  };

  const handleUpdateStatus = (appId: string, status: ApplicationStatus) => {
    const updated = applications.map(app => 
      app.id === appId ? { ...app, status, updatedAt: new Date().toISOString() } : app
    );
    saveApplications(updated);
  };

  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case 'Selected': return 'bg-green-100 text-green-800 border-green-200';
      case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'Applied': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">TPO Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myJobs.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myApplications.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Placements</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {myApplications.filter(a => a.status === 'Selected').length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Applications</CardTitle>
            <Button variant="outline" size="sm" onClick={() => exportToCSV(myApplications, 'applications')}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Job Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Applied On</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myApplications.slice(0, 5).map((app) => {
                  const student = users.find(u => u.id === app.studentId);
                  const job = jobs.find(j => j.id === app.jobId);
                  return (
                    <TableRow key={app.id}>
                      <TableCell>{student?.name}</TableCell>
                      <TableCell>{job?.role} @ {job?.companyName}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(app.status)}>
                          {app.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(app.appliedAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  );
                })}
                {myApplications.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                      No applications yet.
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
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Job Listings</h1>
          <Dialog open={isJobDialogOpen} onOpenChange={setIsJobDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Post New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Post a New Job Opportunity</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddJob} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input required value={newJob.companyName} onChange={e => setNewJob({...newJob, companyName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Job Role</Label>
                    <Input required value={newJob.role} onChange={e => setNewJob({...newJob, role: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Salary (e.g. 10 LPA)</Label>
                    <Input required value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input required value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Deadline</Label>
                  <Input type="date" required value={newJob.deadline} onChange={e => setNewJob({...newJob, deadline: e.target.value})} />
                </div>
                
                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-3">Eligibility Criteria</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Min CGPA</Label>
                      <Input type="number" step="0.1" required value={newJob.criteria?.minCGPA} onChange={e => setNewJob({...newJob, criteria: {...newJob.criteria!, minCGPA: parseFloat(e.target.value)}})} />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Backlogs</Label>
                      <Input type="number" required value={newJob.criteria?.maxBacklogs} onChange={e => setNewJob({...newJob, criteria: {...newJob.criteria!, maxBacklogs: parseInt(e.target.value)}})} />
                    </div>
                  </div>
                  <div className="space-y-2 mt-4">
                    <Label>Departments (Comma separated)</Label>
                    <Input placeholder="CS, IT, ME" onChange={e => setNewJob({...newJob, criteria: {...newJob.criteria!, departments: e.target.value.split(',').map(s => s.trim())}})} />
                  </div>
                </div>
                
                <Button type="submit" className="w-full">Post Job</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {myJobs.map(job => (
            <Card key={job.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{job.role}</CardTitle>
                    <p className="text-sm text-muted-foreground">{job.companyName}</p>
                  </div>
                  <Badge>{job.salary}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-muted-foreground line-clamp-2">
                  {job.description}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-[10px]">CGPA: {job.criteria.minCGPA}+</Badge>
                  <Badge variant="secondary" className="text-[10px]">Backlogs: {job.criteria.maxBacklogs}</Badge>
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  Deadline: {new Date(job.deadline).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
          {myJobs.length === 0 && (
            <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed">
              <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No jobs posted yet</h3>
              <p className="text-muted-foreground">Start by posting your first job opportunity.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activeTab === 'applications') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Manage Applications</h1>
          <Button variant="outline" onClick={() => exportToCSV(myApplications, 'all_applications')}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Job</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myApplications.map((app) => {
                  const student = users.find(u => u.id === app.studentId);
                  const job = jobs.find(j => j.id === app.jobId);
                  return (
                    <TableRow key={app.id}>
                      <TableCell>
                        <div className="font-medium">{student?.name}</div>
                        <div className="text-xs text-muted-foreground">{student?.rollNumber}</div>
                      </TableCell>
                      <TableCell>{job?.role} @ {job?.companyName}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(app.status)}>
                          {app.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={app.status} 
                          onValueChange={(v) => handleUpdateStatus(app.id, v as ApplicationStatus)}
                        >
                          <SelectTrigger className="w-[140px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Applied">Applied</SelectItem>
                            <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                            <SelectItem value="Test Round">Test Round</SelectItem>
                            <SelectItem value="Interview">Interview</SelectItem>
                            <SelectItem value="Selected">Selected</SelectItem>
                            <SelectItem value="Rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};
