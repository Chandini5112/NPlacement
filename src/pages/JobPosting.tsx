import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { JobBasicDetailsForm } from '../components/job-posting/JobBasicDetailsForm';
import { EligibilitySection } from '../components/job-posting/EligibilitySection';
import { SelectionRoundsSection } from '../components/job-posting/SelectionRoundsSection';
import { ApplicationSettingsSection } from '../components/job-posting/ApplicationSettingsSection';
import { NotesSection } from '../components/job-posting/NotesSection';
import { JobPreviewCard } from '../components/job-posting/JobPreviewCard';
import { ArrowLeft, Save, Send, XCircle, Loader2, Info, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '../components/ui/badge';

const initialJobState = {
  companyName: '',
  role: '',
  jobType: 'On-Campus',
  salaryPackage: '',
  location: '',
  venue: '',
  jobDescription: '',
  externalRegistrationLink: '',
  applicationDeadline: '',
  criteria: {
    departments: [],
    minCGPA: 6.0,
    maxBacklogs: 0,
    passingYear: 2026,
    skills: [],
    resumeRequired: true,
    onlyUnplacedStudents: false,
  },
  selectionRounds: ['Aptitude Test', 'Technical Interview', 'HR Interview'],
  settings: {
    allowSingleApplication: true,
    mandatoryAttendance: true,
  },
  notes: {
    studentInstructions: '',
    tpoNotes: '',
    documentsToCarry: '',
  },
  status: 'DRAFT' as 'DRAFT' | 'PUBLISHED' | 'CLOSED',
};

export const JobPosting = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialJobState);
  const [errors, setErrors] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) {
      const fetchJob = async () => {
        try {
          const res = await api.get(`/jobs/all`);
          const job = res.data.find((j: any) => j.id === id);
          if (job) {
            setFormData(job);
          } else {
            toast.error('Job not found');
            navigate('/tpo');
          }
        } catch (err) {
          toast.error('Failed to fetch job details');
        } finally {
          setLoading(false);
        }
      };
      fetchJob();
    }
  }, [id, navigate]);

  const handleFieldChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when field is changed
    if (errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  const validateForm = (isPublishing: boolean) => {
    const newErrors: any = {};
    
    if (!formData.companyName) newErrors.companyName = 'Company name is required';
    if (!formData.role) newErrors.role = 'Job role is required';
    if (!formData.applicationDeadline) newErrors.applicationDeadline = 'Deadline is required';
    
    if (formData.criteria.departments.length === 0) {
      newErrors['criteria.departments'] = 'At least one department is required';
    }
    
    if (formData.criteria.minCGPA === undefined || isNaN(formData.criteria.minCGPA)) {
      newErrors['criteria.minCGPA'] = 'Minimum CGPA is required';
    }
    
    if (formData.criteria.maxBacklogs === undefined || isNaN(formData.criteria.maxBacklogs)) {
      newErrors['criteria.maxBacklogs'] = 'Maximum backlogs is required';
    }

    if (formData.externalRegistrationLink && !/^https?:\/\/.+/.test(formData.externalRegistrationLink)) {
      newErrors.externalRegistrationLink = 'Please enter a valid URL starting with http:// or https://';
    }

    if (isPublishing && formData.selectionRounds.filter(r => r.trim() !== '').length === 0) {
      newErrors.selectionRounds = 'At least one recruitment round is required before publishing';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (status: 'DRAFT' | 'PUBLISHED') => {
    const isPublishing = status === 'PUBLISHED';
    if (!validateForm(isPublishing)) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = { ...formData, status };
      if (id) {
        await api.put(`/jobs/${id}`, payload);
        toast.success(`Job ${isPublishing ? 'published' : 'saved as draft'} successfully`);
      } else {
        await api.post('/jobs', payload);
        toast.success(`Job ${isPublishing ? 'published' : 'saved as draft'} successfully`);
      }
      navigate('/tpo');
    } catch (err) {
      toast.error('Failed to save job');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isFormValid = Object.keys(errors).length === 0 && 
                      formData.companyName && 
                      formData.role && 
                      formData.applicationDeadline && 
                      formData.criteria.departments.length > 0;

  return (
    <div className="max-w-7xl mx-auto pb-20 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-10 border-b border-slate-100 mb-10">
        <div className="space-y-1">
          <div className="flex items-center gap-3 text-sm font-bold text-primary mb-2">
            <Link to="/tpo" className="hover:underline flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" />
              Dashboard
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">{id ? 'Edit Drive' : 'New Drive'}</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-tight">
            {id ? 'Edit Recruitment Drive' : 'Create Recruitment Drive'}
          </h1>
          <p className="text-slate-500 font-medium">Configure job details, eligibility, and recruitment workflow.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => handleSubmit('DRAFT')} disabled={isSubmitting} className="h-11 px-6 font-bold border-slate-200 hover:bg-slate-50">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={() => handleSubmit('PUBLISHED')} disabled={isSubmitting || !isFormValid} className="h-11 px-8 font-bold shadow-lg shadow-primary/20">
            {isSubmitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />}
            Publish Drive
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form Sections */}
        <div className="lg:col-span-7 space-y-12">
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black">01</div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Basic Information</h2>
            </div>
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <JobBasicDetailsForm 
                  data={formData} 
                  onChange={handleFieldChange} 
                  errors={errors}
                />
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black">02</div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Eligibility Criteria</h2>
            </div>
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <EligibilitySection 
                  data={formData} 
                  onChange={handleFieldChange} 
                  errors={errors}
                />
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black">03</div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Selection Process</h2>
            </div>
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <SelectionRoundsSection 
                  rounds={formData.selectionRounds} 
                  onChange={(v) => handleFieldChange('selectionRounds', v)}
                  errors={errors}
                />
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black">04</div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Additional Notes</h2>
            </div>
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <NotesSection 
                  data={formData} 
                  onChange={handleFieldChange} 
                />
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black">05</div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Drive Settings</h2>
            </div>
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <ApplicationSettingsSection 
                  data={formData} 
                  onChange={handleFieldChange} 
                />
              </CardContent>
            </Card>
          </section>

          <div className="pt-10 flex items-center justify-end gap-4 border-t border-slate-100">
            <Button variant="ghost" onClick={() => navigate('/tpo')} className="font-bold text-slate-500">
              Cancel
            </Button>
            <Button onClick={() => handleSubmit('PUBLISHED')} disabled={isSubmitting || !isFormValid} className="h-12 px-10 font-bold shadow-xl shadow-primary/20">
              {isSubmitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : 'Confirm & Publish Drive'}
            </Button>
          </div>
        </div>

        {/* Preview Sidebar */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-10">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Student View Preview</h3>
              <Badge variant="outline" className="text-[10px] font-bold border-slate-200 text-slate-400">Auto-updating</Badge>
            </div>
            <JobPreviewCard data={formData} />
            <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Info className="h-3 w-3 text-primary" />
                Pro Tip
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Ensure your job description is clear and concise. Students are more likely to apply to drives with well-defined selection rounds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
