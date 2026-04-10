import React, { useState, useEffect } from 'react';
import api from '../api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';

export const Profile = () => {
  const [profile, setProfile] = useState({
    rollNumber: '',
    department: '',
    cgpa: 0,
    backlogs: 0,
    passingYear: 2026,
    skills: [] as string[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/students/profile');
        if (res.data) setProfile(res.data);
      } catch (err) {
        toast.error('Failed to fetch profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/students/profile', profile);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Academic Profile</CardTitle>
          <CardDescription>Keep your profile updated to see eligible job opportunities</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Roll Number</Label>
                <Input value={profile.rollNumber} onChange={e => setProfile({...profile, rollNumber: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={profile.department} onValueChange={v => setProfile({...profile, department: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Dept" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CS">Computer Science</SelectItem>
                    <SelectItem value="IT">Information Technology</SelectItem>
                    <SelectItem value="ME">Mechanical</SelectItem>
                    <SelectItem value="EE">Electrical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>CGPA</Label>
                <Input type="number" step="0.01" value={profile.cgpa} onChange={e => setProfile({...profile, cgpa: parseFloat(e.target.value)})} required />
              </div>
              <div className="space-y-2">
                <Label>Backlogs</Label>
                <Input type="number" value={profile.backlogs} onChange={e => setProfile({...profile, backlogs: parseInt(e.target.value)})} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Passing Year</Label>
              <Input type="number" value={profile.passingYear} onChange={e => setProfile({...profile, passingYear: parseInt(e.target.value)})} required />
            </div>

            <div className="space-y-2">
              <Label>Skills (Comma separated)</Label>
              <Input placeholder="React, Node.js, Python" value={profile.skills.join(', ')} onChange={e => setProfile({...profile, skills: e.target.value.split(',').map(s => s.trim())})} />
            </div>
          </CardContent>
          <CardContent className="pt-0">
            <Button type="submit" className="w-full">Save Profile</Button>
          </CardContent>
        </form>
      </Card>
    </div>
  );
};
