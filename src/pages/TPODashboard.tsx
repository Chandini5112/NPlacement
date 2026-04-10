import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Plus, Users, Clock, MapPin, DollarSign, Edit3, Eye } from 'lucide-react';
import { toast } from 'sonner';

export const TPODashboard = () => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs/all');
      setJobs(res.data);
    } catch (err) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">TPO Dashboard</h1>
          <p className="text-muted-foreground font-medium">Manage recruitment drives and track student applications</p>
        </div>
        <Link to="/tpo/jobs/new" className="w-full md:w-auto">
          <Button className="w-full md:w-auto h-12 px-6 font-bold shadow-lg shadow-primary/20">
            <Plus className="h-5 w-5 mr-2" />
            Post New Drive
          </Button>
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map(job => (
          <Card key={job.id} className="pro-card group hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
            <CardHeader className="pb-4 pt-6 px-6">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <CardTitle className="text-xl font-black text-foreground truncate group-hover:text-primary transition-colors">
                    {job.role}
                  </CardTitle>
                  <p className="text-sm font-bold text-primary/70">{job.companyName}</p>
                </div>
                <Badge 
                  className={`
                    px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border-none
                    ${job.status === 'PUBLISHED' ? 'bg-green-100 text-green-700' : job.status === 'DRAFT' ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-700'}
                  `}
                >
                  {job.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Deadline</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary/60" />
                    {new Date(job.applicationDeadline || job.deadline).toLocaleDateString()}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Package</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-green-600">
                    <DollarSign className="h-3.5 w-3.5" />
                    {job.salaryPackage || job.salary}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Location</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground truncate">
                    <MapPin className="h-3.5 w-3.5 text-primary/60" />
                    {job.location}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Type</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Users className="h-3.5 w-3.5 text-primary/60" />
                    {job.jobType || 'Full-Time'}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50">
                <Badge variant="outline" className="bg-slate-50/50 text-[10px] font-bold border-slate-100 text-slate-500">CGPA: {job.criteria.minCGPA}+</Badge>
                <Badge variant="outline" className="bg-slate-50/50 text-[10px] font-bold border-slate-100 text-slate-500">Backlogs: {job.criteria.maxBacklogs}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <Link to={`/tpo/jobs/edit/${job.id}`} className="w-full">
                  <Button variant="outline" size="sm" className="w-full h-10 font-bold border-slate-200 hover:bg-slate-50">
                    <Edit3 className="h-3.5 w-3.5 mr-2" />
                    Edit
                  </Button>
                </Link>
                <Link to={`/tpo/applications/${job.id}`} className="w-full">
                  <Button variant="default" size="sm" className="w-full h-10 font-bold shadow-md shadow-primary/10">
                    <Eye className="h-3.5 w-3.5 mr-2" />
                    Applicants
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
        {jobs.length === 0 && (
          <div className="col-span-full py-24 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plus className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-foreground mb-2">No drives posted yet</h3>
            <p className="text-muted-foreground font-medium mb-8 max-w-sm mx-auto">Start by creating your first recruitment drive to attract top student talent.</p>
            <Link to="/tpo/jobs/new">
              <Button className="h-12 px-8 font-bold">Create Your First Drive</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
