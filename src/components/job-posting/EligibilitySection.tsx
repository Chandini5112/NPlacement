import React, { useState } from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { X, Plus, GraduationCap, Users, BookOpen } from 'lucide-react';

interface EligibilitySectionProps {
  data: any;
  onChange: (field: string, value: any) => void;
  errors: any;
}

const DEPARTMENTS = ['CSE', 'ECE', 'EEE', 'MBA', 'MECH', 'CIVIL'];

export const EligibilitySection: React.FC<EligibilitySectionProps> = ({ data, onChange, errors }) => {
  const [skillInput, setSkillInput] = useState('');

  const toggleDepartment = (dept: string) => {
    const current = data.criteria.departments || [];
    if (current.includes(dept)) {
      onChange('criteria', { ...data.criteria, departments: current.filter((d: string) => d !== dept) });
    } else {
      onChange('criteria', { ...data.criteria, departments: [...current, dept] });
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !data.criteria.skills.includes(skillInput.trim())) {
      onChange('criteria', { ...data.criteria, skills: [...data.criteria.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" />
          <Label className="text-sm font-semibold">Eligible Departments <span className="text-destructive">*</span></Label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {DEPARTMENTS.map(dept => {
            const isSelected = (data.criteria.departments || []).includes(dept);
            return (
              <div 
                key={dept} 
                className={`flex items-center justify-center space-x-2 border rounded-lg px-3 py-3 cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`} 
                onClick={() => toggleDepartment(dept)}
              >
                <Checkbox 
                  id={`dept-${dept}`} 
                  checked={isSelected}
                  onCheckedChange={() => toggleDepartment(dept)}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label htmlFor={`dept-${dept}`} className="text-xs font-bold leading-none cursor-pointer">
                  {dept}
                </label>
              </div>
            );
          })}
        </div>
        {errors['criteria.departments'] && <p className="text-[11px] font-medium text-destructive">{errors['criteria.departments']}</p>}
        <p className="text-[11px] text-muted-foreground flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-slate-400" />
          Select all departments that are eligible to apply.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <Label htmlFor="minCGPA" className="text-sm font-semibold">Minimum CGPA <span className="text-destructive">*</span></Label>
          <Input 
            id="minCGPA" 
            type="number" 
            step="0.01" 
            min="0" 
            max="10"
            value={data.criteria.minCGPA} 
            onChange={(e) => onChange('criteria', { ...data.criteria, minCGPA: parseFloat(e.target.value) })}
            className={`h-10 ${errors['criteria.minCGPA'] ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors['criteria.minCGPA'] && <p className="text-[11px] font-medium text-destructive mt-1">{errors['criteria.minCGPA']}</p>}
          <p className="text-[10px] text-muted-foreground leading-relaxed">Students with CGPA below this will be filtered out.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxBacklogs" className="text-sm font-semibold">Max Backlogs <span className="text-destructive">*</span></Label>
          <Input 
            id="maxBacklogs" 
            type="number" 
            min="0"
            value={data.criteria.maxBacklogs} 
            onChange={(e) => onChange('criteria', { ...data.criteria, maxBacklogs: parseInt(e.target.value) })}
            className={`h-10 ${errors['criteria.maxBacklogs'] ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors['criteria.maxBacklogs'] && <p className="text-[11px] font-medium text-destructive mt-1">{errors['criteria.maxBacklogs']}</p>}
          <p className="text-[10px] text-muted-foreground leading-relaxed">Maximum active backlogs allowed.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="passingYear" className="text-sm font-semibold">Passing Year <span className="text-destructive">*</span></Label>
          <Input 
            id="passingYear" 
            type="number" 
            value={data.criteria.passingYear} 
            onChange={(e) => onChange('criteria', { ...data.criteria, passingYear: parseInt(e.target.value) })}
            className={`h-10 ${errors['criteria.passingYear'] ? 'border-destructive ring-destructive/20' : 'focus-visible:ring-primary/20'}`}
          />
          {errors['criteria.passingYear'] && <p className="text-[11px] font-medium text-destructive mt-1">{errors['criteria.passingYear']}</p>}
        </div>
      </div>

      <div className="space-y-4">
        <Label htmlFor="requiredSkills" className="text-sm font-semibold">Required Skills</Label>
        <div className="flex gap-2">
          <Input 
            id="requiredSkills" 
            placeholder="e.g. Java, Python, SQL" 
            value={skillInput} 
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            className="h-10 focus-visible:ring-primary/20"
          />
          <Button type="button" onClick={addSkill} size="sm" className="h-10 px-4">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 min-h-[32px]">
          {data.criteria.skills.length > 0 ? (
            data.criteria.skills.map((skill: string) => (
              <Badge key={skill} variant="secondary" className="pl-2 pr-1 py-1 gap-1 bg-slate-100 text-slate-700 hover:bg-slate-200 border-none transition-colors">
                {skill}
                <button 
                  type="button"
                  onClick={() => onChange('criteria', { ...data.criteria, skills: data.criteria.skills.filter((s: string) => s !== skill) })}
                  className="hover:bg-slate-300 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))
          ) : (
            <p className="text-[11px] text-slate-400 italic">No skills added yet.</p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-8 pt-4 border-t border-slate-100">
        <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => onChange('criteria', { ...data.criteria, resumeRequired: !data.criteria.resumeRequired })}>
          <Checkbox 
            id="resumeRequired" 
            checked={data.criteria.resumeRequired}
            onCheckedChange={(checked) => onChange('criteria', { ...data.criteria, resumeRequired: !!checked })}
            className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <div className="space-y-0.5">
            <Label htmlFor="resumeRequired" className="text-sm font-semibold cursor-pointer group-hover:text-primary transition-colors">
              Resume Required
            </Label>
            <p className="text-[11px] text-muted-foreground">Students must upload a resume to apply.</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => onChange('criteria', { ...data.criteria, onlyUnplacedStudents: !data.criteria.onlyUnplacedStudents })}>
          <Checkbox 
            id="onlyUnplacedStudents" 
            checked={data.criteria.onlyUnplacedStudents}
            onCheckedChange={(checked) => onChange('criteria', { ...data.criteria, onlyUnplacedStudents: !!checked })}
            className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <div className="space-y-0.5">
            <Label htmlFor="onlyUnplacedStudents" className="text-sm font-semibold cursor-pointer group-hover:text-primary transition-colors">
              Only Unplaced Students
            </Label>
            <p className="text-[11px] text-muted-foreground">Restrict to students without active offers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
