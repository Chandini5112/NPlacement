import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminDashboard } from './pages/AdminDashboard';
import { TPODashboard } from './pages/TPODashboard';
import { JobPosting } from './pages/JobPosting';
import { ApplicationManagement } from './pages/ApplicationManagement';
import { StudentDashboard } from './pages/StudentDashboard';
import { Profile } from './pages/Profile';
import { Layout } from './layouts/Layout';
import { Toaster } from './components/ui/sonner';

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode, roles?: string[] }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;

  return <>{children}</>;
};

const Home = () => {
  const { user } = useAuth();
  if (user?.role === 'ADMIN') return <Navigate to="/admin" />;
  if (user?.role === 'TPO') return <Navigate to="/tpo" />;
  if (user?.role === 'STUDENT') return <Navigate to="/student" />;
  return <Navigate to="/login" />;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            
            <Route path="/admin/*" element={
              <ProtectedRoute roles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/tpo/*" element={
              <ProtectedRoute roles={['TPO']}>
                <Routes>
                  <Route path="/" element={<TPODashboard />} />
                  <Route path="/jobs/new" element={<JobPosting />} />
                  <Route path="/jobs/edit/:id" element={<JobPosting />} />
                  <Route path="/applications/:jobId" element={<ApplicationManagement />} />
                </Routes>
              </ProtectedRoute>
            } />
            
            <Route path="/student/*" element={
              <ProtectedRoute roles={['STUDENT']}>
                <StudentDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute roles={['STUDENT']}>
                <Profile />
              </ProtectedRoute>
            } />
          </Route>
        </Routes>
        <Toaster />
      </BrowserRouter>
    </AuthProvider>
  );
}
