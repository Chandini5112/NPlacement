import { useState, useEffect } from 'react';
import api from '../api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Briefcase, CheckCircle, AlertCircle, MapPin, DollarSign, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export const StudentDashboard = () => {
  const [eligibleJobs, setEligibleJobs] = useState<any[]>([]);
  const [myApplications, setMyApplications] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [jobsRes, appsRes, profileRes] = await Promise.all([
        api.get('/jobs/eligible'),
        api.get('/applications/my'),
        api.get('/students/profile')
      ]);
      setEligibleJobs(jobsRes.data);
      setMyApplications(appsRes.data);
      setProfile(profileRes.data);
    } catch (err) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApply = async (jobId: string) => {
    try {
      await api.post('/applications/apply', { jobId });
      toast.success('Application submitted successfully');
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
        <div className="bg-orange-50 p-6 rounded-full">
          <AlertCircle className="h-12 w-12 text-orange-500" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Complete Your Profile</h2>
          <p className="text-muted-foreground font-medium max-w-md mx-auto">
            You need to complete your academic profile before you can see eligible jobs and apply for recruitment drives.
          </p>
        </div>
        <Link to="/profile">
          <Button className="h-12 px-8 font-bold shadow-lg shadow-primary/20">
            Go to Profile
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">Welcome, {profile.name}</h1>
          <p className="text-muted-foreground font-medium">Track your applications and explore new opportunities</p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Eligible Opportunities</h2>
          </div>
          
          <div className="grid gap-6">
            {eligibleJobs.map(job => {
              const isApplied = myApplications.some(a => a.jobId === job.id);
              return (
                <Card key={job.id} className="pro-card group hover:border-primary/40 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors">{job.role}</h3>
                        <p className="text-lg font-bold text-primary/80">{job.companyName}</p>
                      </div>
                      {isApplied ? (
                        <Badge className="bg-green-50 text-green-700 border border-green-100 px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider">
                          <CheckCircle className="h-3.5 w-3.5 mr-2" /> Applied
                        </Badge>
                      ) : (
                        <Button className="h-11 px-8 font-bold shadow-lg shadow-primary/20" onClick={() => handleApply(job.id)}>
                          Apply Now
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-50">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Location</p>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                          <MapPin className="h-4 w-4 text-slate-400" /> {job.location}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Package</p>
                        <div className="flex items-center gap-2 text-sm font-bold text-green-600">
                          <DollarSign className="h-4 w-4" /> {job.salaryPackage || job.salary}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Deadline</p>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                          <Calendar className="h-4 w-4 text-slate-400" /> {new Date(job.applicationDeadline || job.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            {eligibleJobs.length === 0 && (
              <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                <p className="text-muted-foreground font-medium">No eligible jobs found at the moment.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="flex items-center gap-3">
            <div className="bg-slate-100 p-2 rounded-lg">
              <CheckCircle className="h-5 w-5 text-slate-500" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">My Applications</h2>
          </div>
          
          <div className="space-y-4">
            {myApplications.map(app => {
              const job = eligibleJobs.find(j => j.id === app.jobId) || { role: 'Job', companyName: 'Company' };
              return (
                <Card key={app.id} className="pro-card border-l-4 border-l-primary">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-center gap-4">
                      <div className="min-w-0">
                        <p className="font-black text-slate-900 truncate">{job.role}</p>
                        <p className="text-xs font-bold text-primary/70 truncate">{job.companyName}</p>
                      </div>
                      <Badge className="bg-slate-100 text-slate-600 border-none font-black text-[10px] uppercase tracking-wider">
                        {app.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            {myApplications.length === 0 && (
              <div className="text-center py-12 bg-slate-50/50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No applications yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
