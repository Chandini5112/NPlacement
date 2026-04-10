import React from 'react';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

interface NotesSectionProps {
  data: any;
  onChange: (field: string, value: any) => void;
}

export const NotesSection: React.FC<NotesSectionProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="studentInstructions">Instructions for Students</Label>
        <Textarea 
          id="studentInstructions" 
          placeholder="e.g. Please bring 2 copies of your resume and original ID proof." 
          rows={3}
          value={data.notes?.studentInstructions || ''} 
          onChange={(e) => onChange('notes', { ...data.notes, studentInstructions: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">These will be visible to students on the job details page.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="documentsToCarry">Documents to Carry</Label>
        <Textarea 
          id="documentsToCarry" 
          placeholder="e.g. Resume, Marksheets, Photo ID" 
          rows={2}
          value={data.notes?.documentsToCarry || ''} 
          onChange={(e) => onChange('notes', { ...data.notes, documentsToCarry: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tpoNotes">Internal TPO Notes (Private)</Label>
        <Textarea 
          id="tpoNotes" 
          placeholder="Internal notes for other TPOs or admin." 
          rows={2}
          value={data.notes?.tpoNotes || ''} 
          onChange={(e) => onChange('notes', { ...data.notes, tpoNotes: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">These notes are only visible to TPOs and Admins.</p>
      </div>
    </div>
  );
};
