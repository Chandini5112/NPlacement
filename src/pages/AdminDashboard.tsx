import React, { useState, useEffect } from 'react';
import api from '../api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Users, UserPlus, Trash2, Download, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

export const AdminDashboard = () => {
  const [tpos, setTpos] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [newTPO, setNewTPO] = useState({ name: '', email: '', password: '' });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const fetchData = async () => {
    try {
      const [tpoRes, statsRes] = await Promise.all([
        api.get('/admin/tpo'),
        api.get('/reports/stats')
      ]);
      setTpos(tpoRes.data);
      setStats(statsRes.data);
    } catch (err) {
      toast.error('Failed to fetch data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddTPO = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/tpo', newTPO);
      toast.success('TPO account created');
      setNewTPO({ name: '', email: '', password: '' });
      setIsDialogOpen(false);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create TPO');
    }
  };

  const handleDeleteTPO = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await api.delete(`/admin/tpo/${id}`);
      toast.success('TPO deleted');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete TPO');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Add TPO
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create TPO Account</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddTPO} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="tpo-name">Name</Label>
                <Input id="tpo-name" value={newTPO.name} onChange={e => setNewTPO({...newTPO, name: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tpo-email">Email</Label>
                <Input id="tpo-email" type="email" value={newTPO.email} onChange={e => setNewTPO({...newTPO, email: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tpo-pass">Password</Label>
                <Input id="tpo-pass" type="password" value={newTPO.password} onChange={e => setNewTPO({...newTPO, password: e.target.value})} required />
              </div>
              <Button type="submit" className="w-full">Create Account</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {stats && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Placed Students</CardTitle>
              <BarChart3 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPlaced}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
              <div className="text-xs font-bold text-green-600">
                {stats.totalStudents > 0 ? ((stats.totalPlaced / stats.totalStudents) * 100).toFixed(1) : 0}%
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalStudents > 0 ? ((stats.totalPlaced / stats.totalStudents) * 100).toFixed(1) : 0}%
              </div>
            </CardContent>
          </Card>
        </div>
      )}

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
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tpos.map(tpo => (
                <TableRow key={tpo.id}>
                  <TableCell className="font-medium">{tpo.name}</TableCell>
                  <TableCell>{tpo.email}</TableCell>
                  <TableCell>{new Date(tpo.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteTPO(tpo.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {tpos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">No TPO accounts found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
