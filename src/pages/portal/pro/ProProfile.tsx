import React from 'react';
import { Card, Button } from '../../../components/ui/EnterpriseComponents';
import { User, Mail, Building2, ShieldAlert, Key, Globe, Camera, Monitor, Zap } from 'lucide-react';

export default function ProProfile() {
  const profile = {
    name: 'pro_user',
    email: 'pro@editplussign.com',
    org: 'editplussign Professional',
    plan: 'PRO',
    joined: 'Feb 10, 2026',
    timezone: 'UTC-05:00 (EST)'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#07282E] leading-none mb-1">User Profile</h1>
        <p className="text-xs text-slate-500 italic">Professional identity and account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center text-center py-10 space-y-4">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center border-4 border-white shadow-md ring-1 ring-slate-100 italic font-black text-2xl text-[#849E92]">
               PR
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 bg-[#07282E] text-white rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform">
               <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#07282E] capitalize">{profile.name}</h2>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded">Professional Admin</span>
          </div>
          <div className="flex flex-col gap-1 w-full px-8 pt-4">
            <div className="flex justify-between text-[11px] font-medium border-b border-slate-50 pb-2">
              <span className="text-slate-400">Account ID</span>
              <span className="text-slate-700 font-mono">PRO_88291</span>
            </div>
            <div className="flex justify-between text-[11px] font-medium pt-2">
              <span className="text-slate-400">Member Since</span>
              <span className="text-slate-700">{profile.joined}</span>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card title="ACCOUNT DETAILS">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <User className="w-3.5 h-3.5" /> User Identity
                </label>
                <div className="text-sm font-bold text-[#07282E]">{profile.name}</div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" /> Email Address
                </label>
                <div className="text-sm font-bold text-[#0a1e27]">{profile.email}</div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5" /> Organization
                </label>
                <div className="text-sm font-bold text-[#0a1e27]">{profile.org}</div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5" /> Subscription Plan
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#0a1e27]">{profile.plan}</span>
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded uppercase tracking-tighter">Soft Block (FUP)</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5" /> Timezone
                </label>
                <div className="text-sm font-bold text-[#0a1e27]">{profile.timezone}</div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow hover:bg-black transition-all uppercase tracking-widest">
                    Update Profile
                  </button>
                  <button className="px-4 py-2 border border-slate-200 text-slate-700 text-[11px] font-bold rounded shadow-sm hover:bg-slate-50 transition-all uppercase tracking-widest">
                    Manage Security
                  </button>
               </div>
               <button className="text-[11px] font-bold text-[#D93025] hover:underline uppercase tracking-wide">Deactivate Account</button>
            </div>
          </Card>

          <Card title="SECURITY PREFERENCES">
             <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg group cursor-pointer hover:bg-slate-50 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-white flex items-center justify-center shadow-sm">
                        <ShieldAlert className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs font-bold text-[#0a1e27]">Two-Factor Authentication</span>
                         <span className="text-[10px] text-slate-400 font-medium">Enhanced account protection via mobile authenticator</span>
                      </div>
                   </div>
                   <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Enabled</div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg group cursor-pointer hover:bg-slate-50 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-white flex items-center justify-center shadow-sm">
                        <Key className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs font-bold text-[#0a1e27]">Developer Access Key</span>
                         <span className="text-[10px] text-slate-400 font-medium">Manage High-Throughput API tokens</span>
                      </div>
                   </div>
                   <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">12 ACTIVE</div>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
