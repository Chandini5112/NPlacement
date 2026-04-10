import React from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface JobBasicDetailsFormProps {
  data: any;
  onChange: (field: string, value: any) => void;
  errors: any;
}

export const JobBasicDetailsForm: React.FC<JobBasicDetailsFormProps> = ({ data, onChange, errors }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <div className="space-y-2">
          <Label htmlFor="companyName" className="text-sm font-semibold">Company Name <span className="text-destructive">*</span></Label>
          <Input 
            id="companyName" 
            placeholder="e.g. Google, Microsoft" 
            value={data.companyName} 
            onChange={(e) => onChange('companyName', e.target.value)}
            className={`h-10 ${errors.companyName ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors.companyName && <p className="text-[11px] font-medium text-destructive mt-1">{errors.companyName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="role" className="text-sm font-semibold">Job Role <span className="text-destructive">*</span></Label>
          <Input 
            id="role" 
            placeholder="e.g. Software Engineer" 
            value={data.role} 
            onChange={(e) => onChange('role', e.target.value)}
            className={`h-10 ${errors.role ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors.role && <p className="text-[11px] font-medium text-destructive mt-1">{errors.role}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobType" className="text-sm font-semibold">Job Type</Label>
          <Select value={data.jobType} onValueChange={(v) => onChange('jobType', v)}>
            <SelectTrigger id="jobType" className="h-10 focus:ring-primary/20">
              <SelectValue placeholder="Select Job Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="On-Campus">On-Campus</SelectItem>
              <SelectItem value="Off-Campus">Off-Campus</SelectItem>
              <SelectItem value="Internship">Internship</SelectItem>
              <SelectItem value="Full-Time">Full-Time</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryPackage" className="text-sm font-semibold">Salary Package</Label>
          <Input 
            id="salaryPackage" 
            placeholder="e.g. 12 LPA" 
            value={data.salaryPackage} 
            onChange={(e) => onChange('salaryPackage', e.target.value)}
            className="h-10 focus-visible:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-semibold">Location</Label>
          <Input 
            id="location" 
            placeholder="e.g. Bangalore, Remote" 
            value={data.location} 
            onChange={(e) => onChange('location', e.target.value)}
            className="h-10 focus-visible:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="venue" className="text-sm font-semibold">Venue</Label>
          <Input 
            id="venue" 
            placeholder="e.g. Seminar Hall 1" 
            value={data.venue} 
            onChange={(e) => onChange('venue', e.target.value)}
            className="h-10 focus-visible:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="applicationDeadline" className="text-sm font-semibold">Application Deadline <span className="text-destructive">*</span></Label>
          <Input 
            id="applicationDeadline" 
            type="date" 
            value={data.applicationDeadline} 
            onChange={(e) => onChange('applicationDeadline', e.target.value)}
            className={`h-10 ${errors.applicationDeadline ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors.applicationDeadline && <p className="text-[11px] font-medium text-destructive mt-1">{errors.applicationDeadline}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="externalRegistrationLink" className="text-sm font-semibold">External Link (Optional)</Label>
          <Input 
            id="externalRegistrationLink" 
            placeholder="https://company.com/careers" 
            value={data.externalRegistrationLink} 
            onChange={(e) => onChange('externalRegistrationLink', e.target.value)}
            className={`h-10 ${errors.externalRegistrationLink ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors.externalRegistrationLink && <p className="text-[11px] font-medium text-destructive mt-1">{errors.externalRegistrationLink}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="jobDescription" className="text-sm font-semibold">Job Description</Label>
        <Textarea 
          id="jobDescription" 
          placeholder="Detailed job description, responsibilities, etc." 
          rows={6}
          value={data.jobDescription} 
          onChange={(e) => onChange('jobDescription', e.target.value)}
          className="resize-none focus-visible:ring-primary/20"
        />
      </div>
    </div>
  );
};
