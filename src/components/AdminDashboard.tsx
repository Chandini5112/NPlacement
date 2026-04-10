import React, { useState } from 'react';
import { useStore } from '../lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Users, Briefcase, GraduationCap, UserPlus, Trash2, Download, CheckCircle } from 'lucide-react';
import { exportToCSV } from '../lib/csv';
import { User } from '../types';

export const AdminDashboard: React.FC = () => {
  const { users, jobs, applications, saveUsers } = useStore();
  const [newTPO, setNewTPO] = useState({ name: '', email: '' });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const tpos = users.filter(u => u.role === 'TPO');
  const students = users.filter(u => u.role === 'STUDENT');

  const handleAddTPO = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `tpo-${Date.now()}`,
      name: newTPO.name,
      email: newTPO.email,
      role: 'TPO',
    };
    saveUsers([...users, newUser]);
    setNewTPO({ name: '', email: '' });
    setIsDialogOpen(false);
  };

  const handleDeleteUser = (id: string) => {
    if (deleteConfirm === id) {
      saveUsers(users.filter(u => u.id !== id));
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const stats = [
    { label: 'Total TPOs', value: tpos.length, icon: Users, color: 'text-blue-600' },
    { label: 'Total Students', value: students.length, icon: GraduationCap, color: 'text-green-600' },
    { label: 'Total Jobs', value: jobs.length, icon: Briefcase, color: 'text-purple-600' },
    { label: 'Applications', value: applications.length, icon: UserPlus, color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => exportToCSV(users, 'all_users')}>
            <Download className="h-4 w-4 mr-2" />
            Export Users
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Add TPO
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New TPO Account</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddTPO} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    value={newTPO.name} 
                    onChange={e => setNewTPO({...newTPO, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={newTPO.email} 
                    onChange={e => setNewTPO({...newTPO, email: e.target.value})}
                    required 
                  />
                </div>
                <Button type="submit" className="w-full">Create Account</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>TPO Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tpos.map((tpo) => (
                <TableRow key={tpo.id}>
                  <TableCell className="font-medium">{tpo.name}</TableCell>
                  <TableCell>{tpo.email}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className={deleteConfirm === tpo.id ? "text-white bg-destructive hover:bg-destructive/90" : "text-destructive"}
                      onClick={() => handleDeleteUser(tpo.id)}
                    >
                      {deleteConfirm === tpo.id ? <CheckCircle className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {tpos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-4 text-muted-foreground">
                    No TPO accounts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
