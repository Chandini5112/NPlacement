import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { GraduationCap, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      toast.success('Logged in successfully');
      navigate('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50/50">
      {/* Left Side - Supportive Branding Panel */}
      <div className="hidden lg:flex lg:w-[40%] p-12 xl:p-20 flex-col justify-between relative overflow-hidden bg-white border-r border-slate-200/60">
        {/* Subtle Depth & Texture */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-slate-100/50 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-[80px]" />
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-slate-900 p-2.5 rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">NPlacement</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-10">
          <div className="space-y-8">
            <img 
              src="https://raw.githubusercontent.com/chandiniyelloji/NPlacement/main/narayana-logo.png" 
              alt="Narayana College Logo" 
              className="h-16 w-auto opacity-80 grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://narayanagroup.com/wp-content/uploads/2022/07/Narayana-Logo.png";
                (e.target as HTMLImageElement).className = "h-12 w-auto opacity-60 mb-2";
              }}
            />
            
            <div className="space-y-4">
              <h1 className="text-4xl xl:text-5xl font-bold text-slate-900 leading-[1.15] tracking-tight">
                Empowering the <br />
                Next Generation of <br />
                <span className="text-primary italic">Professionals</span>
              </h1>
              <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
                The official career gateway for Narayana Engineering College. Bridging academic excellence with professional success.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-100">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-slate-900">500+</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Partner Recruiters</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-slate-900">95%</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Placement Rate</p>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
            © 2026 Narayana Engineering College
          </p>
        </div>
      </div>

      {/* Right Side - Primary Focus: Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-20 bg-slate-50/50">
        <div className="w-full max-w-[440px] space-y-8">
          {/* Mobile Branding */}
          <div className="lg:hidden flex flex-col items-center text-center space-y-4 mb-12">
            <div className="bg-slate-900 p-3 rounded-2xl shadow-lg shadow-slate-900/10">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">NPlacement</h2>
              <p className="text-sm font-medium text-slate-500">Narayana Engineering College</p>
            </div>
          </div>

          <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.04)] rounded-[2.5rem] overflow-hidden bg-white">
            <CardHeader className="pt-12 px-10 pb-2 text-center">
              <CardTitle className="text-4xl font-bold tracking-tight text-slate-900 mb-2">Sign In</CardTitle>
              <CardDescription className="text-base font-medium text-slate-500">
                Enter your credentials to access your dashboard
              </CardDescription>
            </CardHeader>
            
            <form onSubmit={handleSubmit}>
              <CardContent className="px-10 py-8 space-y-6">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                      Institutional Email
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@narayanagroup.com"
                      className="h-14 px-5 rounded-2xl border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-primary/10 focus:border-primary transition-all text-base font-medium"
                      value={email} 
                      onChange={e => setEmail(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        Password
                      </Label>
                      <Link to="#" className="text-xs font-bold text-primary hover:underline">
                        Forgot?
                      </Link>
                    </div>
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••"
                      className="h-14 px-5 rounded-2xl border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-primary/10 focus:border-primary transition-all text-base font-medium"
                      value={password} 
                      onChange={e => setPassword(e.target.value)} 
                      required 
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-14 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] bg-primary hover:bg-primary/90"
                >
                  Sign In to Portal
                </Button>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100/50 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Demo Access</p>
                  </div>
                  <p className="text-xs font-bold text-slate-600">
                    Admin: <span className="text-primary">admin@college.edu</span> / password
                  </p>
                </div>
              </CardContent>

              <CardFooter className="px-10 pb-12 pt-0 flex justify-center border-t border-slate-50 mt-4">
                <p className="text-sm font-medium text-slate-500 mt-6">
                  New student? <Link to="/register" className="text-primary font-bold hover:underline ml-1">Create an account</Link>
                </p>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
