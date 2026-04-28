import React from 'react';
import { Card, Button } from '../../../components/ui/EnterpriseComponents';
import { User, Mail, Building2, ShieldAlert, Key, Globe, Camera, Monitor } from 'lucide-react';

export default function BasicProfile() {
  const profile = {
    name: 'ashwadha',
    email: 'user@editplussign.com',
    org: 'editplussign Global Services',
    plan: 'BASIC',
    joined: 'Jan 15, 2026',
    timezone: 'UTC+5:30 (IST)'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">User Profile</h1>
        <p className="text-xs text-slate-500 italic">Personal identity and account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center text-center py-10 space-y-4">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center border-4 border-white shadow-md ring-1 ring-slate-100">
               <User className="w-10 h-10 text-slate-400" />
            </div>
            <button className="absolute bottom-0 right-0 p-1.5 bg-[#0a1e27] text-white rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform">
               <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0a1e27] capitalize">{profile.name}</h2>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded">Standard User</span>
          </div>
          <div className="flex flex-col gap-1 w-full px-8 pt-4">
            <div className="flex justify-between text-[11px] font-medium border-b border-slate-50 pb-2">
              <span className="text-slate-400">Account ID</span>
              <span className="text-slate-700 font-mono">USR_94821</span>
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
                <div className="text-sm font-bold text-[#0a1e27]">{profile.name}</div>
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
                  <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded uppercase tracking-tighter">Hard Policy</span>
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
                        <ShieldAlert className="w-5 h-5 text-red-500" />
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs font-bold text-[#0a1e27]">Two-Factor Authentication</span>
                         <span className="text-[10px] text-slate-400 font-medium">Add an extra layer of security to your account</span>
                      </div>
                   </div>
                   <div className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Disabled</div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg group cursor-pointer hover:bg-slate-50 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-white flex items-center justify-center shadow-sm">
                        <Key className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs font-bold text-[#0a1e27]">Personal Access Tokens</span>
                         <span className="text-[10px] text-slate-400 font-medium">Manage API keys for automated integrations</span>
                      </div>
                   </div>
                   <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">03 ACTIVE</div>
                </div>
             </div>
          </Card>

          <Card title="ORGANIZATION STRATEGY">
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3 rounded border border-slate-100">
                  <div className="text-[9px] font-bold text-slate-400 uppercase">Primary Location</div>
                  <div className="text-sm font-bold text-slate-700">Mumbai, India</div>
                </div>
                <div className="bg-slate-50 p-3 rounded border border-slate-100">
                  <div className="text-[9px] font-bold text-slate-400 uppercase">Billing Currency</div>
                  <div className="text-sm font-bold text-slate-700">INR (₹) / USD ($)</div>
                </div>
              </div>
              <div className="bg-emerald-50/30 p-3 rounded border border-emerald-100/50">
                <div className="text-[9px] font-bold text-emerald-600 uppercase">Strategic Priority</div>
                <p className="text-[11px] text-slate-600 mt-1 italic">Focusing on regional expansion and core document processing efficiency for Q2.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
