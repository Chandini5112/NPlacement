import React from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Plus, Trash2, GripVertical, Info } from 'lucide-react';

interface SelectionRoundsSectionProps {
  rounds: string[];
  onChange: (rounds: string[]) => void;
  errors: any;
}

export const SelectionRoundsSection: React.FC<SelectionRoundsSectionProps> = ({ rounds, onChange, errors }) => {
  const addRound = () => {
    onChange([...rounds, '']);
  };

  const removeRound = (index: number) => {
    const newRounds = rounds.filter((_, i) => i !== index);
    onChange(newRounds);
  };

  const updateRound = (index: number, value: string) => {
    const newRounds = [...rounds];
    newRounds[index] = value;
    onChange(newRounds);
  };

  return (
    <div className="space-y-8">
      <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 flex gap-4">
        <div className="bg-primary/10 p-2 rounded-lg h-fit">
          <Info className="h-5 w-5 text-primary" />
        </div>
        <div className="text-sm">
          <p className="font-bold text-primary mb-1">Recruitment Workflow</p>
          <div className="flex flex-wrap items-center gap-2 text-slate-600 font-medium">
            <span>Applied</span>
            <span className="text-slate-300">→</span>
            <span>Shortlisted</span>
            <span className="text-slate-300">→</span>
            <span className="text-primary font-bold">Your Rounds</span>
            <span className="text-slate-300">→</span>
            <span>Selected / Rejected</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Define the specific rounds students will go through for this drive.</p>
        </div>
      </div>

      <div className="space-y-4">
        {rounds.map((round, index) => (
          <div key={index} className="group flex items-center gap-4 bg-slate-50/50 p-3 rounded-xl border border-transparent hover:border-slate-200 hover:bg-white transition-all duration-200">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 shadow-sm">
              {index + 1}
            </div>
            <GripVertical className="h-4 w-4 text-slate-300 cursor-grab group-hover:text-slate-400" />
            <Input 
              placeholder={`e.g. Round ${index + 1}: Technical Interview`} 
              value={round} 
              onChange={(e) => updateRound(index, e.target.value)}
              className="flex-1 h-10 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 px-0 text-sm font-medium placeholder:text-slate-400"
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-slate-400 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
              onClick={() => removeRound(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}

        <Button 
          type="button" 
          variant="outline" 
          className="w-full h-12 border-dashed border-2 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all" 
          onClick={addRound}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Recruitment Round
        </Button>
        {errors.selectionRounds && <p className="text-[11px] font-medium text-destructive mt-2 text-center">{errors.selectionRounds}</p>}
      </div>
    </div>
  );
};
