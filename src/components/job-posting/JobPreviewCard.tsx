import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, DollarSign, Calendar, Users, GraduationCap, Eye } from 'lucide-react';

interface JobPreviewCardProps {
  data: any;
}

export const JobPreviewCard: React.FC<JobPreviewCardProps> = ({ data }) => {
  return (
    <Card className="sticky top-24 border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden rounded-2xl">
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-white text-sm flex items-center gap-2">
          <Eye className="h-4 w-4 text-primary" />
          Live Preview
        </h3>
        <Badge className="bg-primary/20 text-primary border-none text-[10px] font-bold">
          {data.status}
        </Badge>
      </div>
      <CardHeader className="pb-4 pt-6">
        <div className="space-y-1">
          <CardTitle className="text-2xl font-black tracking-tight text-slate-900 leading-tight">
            {data.role || 'Job Role'}
          </CardTitle>
          <p className="text-lg font-semibold text-primary/80">{data.companyName || 'Company Name'}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <MapPin className="h-4 w-4 text-slate-400" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Location</p>
              <p className="text-sm font-bold text-slate-700">{data.location || 'Not specified'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <DollarSign className="h-4 w-4 text-green-500" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Salary Package</p>
              <p className="text-sm font-bold text-slate-700">{data.salaryPackage || 'Not specified'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <Calendar className="h-4 w-4 text-orange-500" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Deadline</p>
              <p className="text-sm font-bold text-slate-700">{data.applicationDeadline || 'Not specified'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Eligibility</h4>
            <div className="h-px flex-1 bg-slate-100 ml-4" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Users className="h-4 w-4 text-slate-400 mt-0.5" />
              <div className="flex flex-wrap gap-1.5">
                {data.criteria.departments.length > 0 ? (
                  data.criteria.departments.map((d: string) => (
                    <Badge key={d} variant="secondary" className="text-[10px] font-bold bg-slate-100 text-slate-600 border-none">
                      {d}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No branches selected</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-4 w-4 text-slate-400" />
              <p className="text-sm font-bold text-slate-700">
                {data.criteria.minCGPA} CGPA <span className="text-slate-300 mx-1">|</span> {data.criteria.maxBacklogs} Backlogs
              </p>
            </div>
          </div>
        </div>

        {data.selectionRounds.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Process</h4>
              <div className="h-px flex-1 bg-slate-100 ml-4" />
            </div>
            <div className="relative pl-6 space-y-4 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {data.selectionRounds.map((round: string, i: number) => (
                <div key={i} className="relative flex items-center gap-3">
                  <div className="absolute -left-[21px] w-3 h-3 rounded-full bg-white border-2 border-primary shadow-sm z-10" />
                  <span className={`text-xs font-bold ${round ? 'text-slate-700' : 'text-slate-300 italic'}`}>
                    {round || `Round ${i + 1}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
