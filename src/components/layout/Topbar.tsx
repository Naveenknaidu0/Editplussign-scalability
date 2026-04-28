import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, ChevronDown, Sparkles, Home, User } from 'lucide-react';
import { authService } from '../../services/auth.service';

export default function Topbar() {
  const navigate = useNavigate();
  const user = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name?.slice(0, 2).toUpperCase() || 'US';
  };

  return (
    <header className="bg-[#07282E] h-12 flex items-center justify-between px-4 text-white shrink-0 z-20 shadow-md">
      <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/')}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-sm flex items-center justify-center bg-transparent overflow-hidden">
             <img src="input_file_0.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex items-center tracking-tight text-lg">
            <span className="font-bold text-white">editplussign</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium hover:bg-white/10 rounded transition-all">
          <Sparkles className="w-3.5 h-3.5 text-accent-brand" />
          <span>Ask AI</span>
        </button>

        <button className="p-1.5 hover:bg-white/10 rounded transition-colors relative">
          <Bell className="w-4 h-4 text-white/80" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent-brand rounded-full"></span>
        </button>

        <div className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded cursor-pointer transition-all border border-transparent hover:border-white/5">
          <div className="w-6 h-6 rounded bg-[#849E92] flex items-center justify-center text-[10px] font-bold text-white uppercase italic">
            {getInitials(user.name)}
          </div>
          <span className="text-xs font-medium text-white/90">{user.name || 'Admin'}</span>
          <ChevronDown className="w-3 h-3 text-white/60" />
        </div>

        <div className="h-4 w-px bg-white/10 mx-1"></div>

        <button onClick={() => navigate('/')} className="p-1.5 hover:bg-white/10 rounded transition-colors">
          <Home className="w-4 h-4 text-white/80" />
        </button>
        
        <button 
          onClick={handleLogout}
          className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/80"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
