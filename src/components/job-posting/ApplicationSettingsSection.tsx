import React from 'react';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

interface ApplicationSettingsSectionProps {
  data: any;
  onChange: (field: string, value: any) => void;
}

export const ApplicationSettingsSection: React.FC<ApplicationSettingsSectionProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Label className="text-base font-semibold">Publishing Status</Label>
        <RadioGroup 
          value={data.status} 
          onValueChange={(v) => onChange('status', v)}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-slate-50 transition-colors">
            <RadioGroupItem value="DRAFT" id="status-draft" />
            <Label htmlFor="status-draft" className="cursor-pointer font-medium">Draft</Label>
          </div>
          <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-slate-50 transition-colors">
            <RadioGroupItem value="PUBLISHED" id="status-published" />
            <Label htmlFor="status-published" className="cursor-pointer font-medium">Published</Label>
          </div>
          <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-slate-50 transition-colors">
            <RadioGroupItem value="CLOSED" id="status-closed" />
            <Label htmlFor="status-closed" className="cursor-pointer font-medium">Closed</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <Label className="text-base font-semibold">Other Settings</Label>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox 
              id="allowSingleApplication" 
              checked={data.settings?.allowSingleApplication}
              onCheckedChange={(checked) => onChange('settings', { ...data.settings, allowSingleApplication: !!checked })}
              className="mt-1"
            />
            <div className="space-y-1">
              <Label htmlFor="allowSingleApplication" className="text-sm font-medium cursor-pointer">
                Single Application Only
              </Label>
              <p className="text-xs text-muted-foreground">
                Students can only apply once. They cannot withdraw and re-apply.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox 
              id="mandatoryAttendance" 
              checked={data.settings?.mandatoryAttendance}
              onCheckedChange={(checked) => onChange('settings', { ...data.settings, mandatoryAttendance: !!checked })}
              className="mt-1"
            />
            <div className="space-y-1">
              <Label htmlFor="mandatoryAttendance" className="text-sm font-medium cursor-pointer">
                Mandatory Attendance
              </Label>
              <p className="text-xs text-muted-foreground">
                Attendance is compulsory for all selection rounds if shortlisted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
