import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, UserRole } from '../services/auth.service';
import { Button } from '../components/ui/EnterpriseComponents';
import { Shield, Mail, Lock, ChevronDown } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('basic_user');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    authService.login(role);
    
    // Redirect based on role
    switch (role) {
      case 'super_admin': navigate('/admin'); break;
      case 'pro_admin': navigate('/pro'); break;
      case 'enterprise_admin': navigate('/enterprise'); break;
      default: navigate('/app'); break;
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-page-bg font-sans">
      <div className="w-full max-w-sm px-4">
        <div className="bg-white border border-border-brand rounded shadow-lg overflow-hidden">
          <div className="bg-[#07282E] p-8 text-white text-center">
            <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center mx-auto mb-4 shadow-xl overflow-hidden p-1">
               <img src="input_file_0.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              editplussign
            </h1>
            <p className="text-[10px] text-white/50 uppercase tracking-[0.2em] mt-2 font-bold italic">Centralized Management</p>
          </div>
          
          <form onSubmit={handleLogin} className="p-8 space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 group-focus-within:text-[#07282E] transition-colors" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@editplussign.com"
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#07282E] bg-slate-50/30 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400 group-focus-within:text-[#07282E] transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#07282E] bg-slate-50/30 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Access Role</label>
              <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50/30 group">
                <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-[#07282E] transition-colors" />
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full appearance-none px-4 py-2.5 text-sm focus:outline-none bg-transparent cursor-pointer text-slate-700 font-semibold"
                >
                  <option value="super_admin">Super Admin (Internal)</option>
                  <option value="basic_user">Basic Client Portal</option>
                  <option value="pro_admin">Pro Client Portal</option>
                  <option value="enterprise_admin">Enterprise Client Portal</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full py-3.5 bg-[#07282E] text-white text-[11px] font-black rounded-lg shadow-lg hover:bg-[#0a353d] transform hover:-translate-y-0.5 transition-all uppercase tracking-[2px] mt-2">
              Sign In to Dashboard
            </button>
          </form>

          <div className="px-6 py-4 bg-page-bg border-t border-border-brand text-center">
            <span className="text-[10px] text-text-secondary font-medium italic">
              Foundation Layer POC • v4.2.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
