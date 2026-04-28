import React, { useState } from 'react';
import { Card } from '../../../components/ui/EnterpriseComponents';
import { 
  RotateCcw, 
  Calendar, 
  UserCircle, 
  Layers, 
  ShieldCheck,
  Building,
  Search,
  ChevronDown,
  ChevronUp,
  Activity,
  Zap,
  Globe,
  Building2,
  ListFilter
} from 'lucide-react';

const MOCK_LOGS = [
  {
    id: '1',
    date: '04-26-2026',
    time: '14:30',
    user: 'ent_admin_1',
    category: 'Billing',
    action: 'Overage Threshold Reached',
    description: 'Enterprise soft limit exceeded. Consumption metrics logged for end-of-month billing adjustment.',
    metadata: { feature: 'Merge PDF', consumed: 12400, limit: 10000, overageRate: '$0.05/doc' }
  },
  {
    id: '2',
    date: '04-25-2026',
    time: '10:00',
    user: 'system',
    category: 'Storage',
    action: 'Archive Processed',
    description: 'Quarterly audit logs archived to secure cold storage.',
    metadata: { volume: '1.2GB', destination: 'Secure-Vault-01' }
  }
];

export default function EnterpriseAuditLogs() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    const newSet = new Set(expandedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedIds(newSet);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] -m-4">
      <div className="flex h-full gap-6 p-6">
        <div className="w-[300px] shrink-0">
          <Card className="p-5 border-none shadow-sm ring-1 ring-black/5 bg-white h-fit">
            <h2 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
              Audit Filters
              <RotateCcw className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-slate-600" />
            </h2>
            <div className="space-y-4">
               <div>
                 <label className="text-[10px] font-bold text-slate-500 uppercase">Start Date</label>
                 <div className="relative mt-1">
                   <input type="date" className="w-full px-3 py-2 text-xs border border-slate-200 rounded outline-none shadow-inner" defaultValue="2026-04-01" />
                   <Calendar className="absolute right-2.5 top-2 w-4 h-4 text-slate-400 pointer-events-none" />
                 </div>
               </div>
               <button className="w-full py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-md flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-black transition-all">
                 <Search className="w-4 h-4" /> Apply Filter
               </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 italic text-[10px] text-slate-400 leading-relaxed font-medium">
              Enterprise logs are persisted indefinitely per Service Level Agreement (SLA). All operational events are cryptographically signed.
            </div>
          </Card>
        </div>

        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <Card className="p-6 border-none shadow-sm ring-1 ring-black/5 bg-white overflow-hidden flex flex-col">
            <div className="grid grid-cols-3 gap-y-4 mb-8 bg-slate-50/50 p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <UserCircle className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Admin</div>
                  <div className="text-xs font-bold text-[#0a1e27]">ent_admin_1</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Plan</div>
                  <div className="text-xs font-bold text-[#0a1e27]">Enterprise Plus</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Policy</div>
                  <div className="text-xs font-bold text-blue-600 font-black">UNLIMITED / SOFT</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">DC Region</div>
                  <div className="text-xs font-bold text-[#0a1e27]">Global - Multizone</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">SLA Health</div>
                  <div className="text-xs font-bold text-emerald-600 font-black">99.99% UP</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Company</div>
                  <div className="text-xs font-bold text-[#0a1e27]">AdamsBridge HQ</div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className="relative">
                <div className="absolute left-[135px] top-6 bottom-6 w-0.5 bg-slate-100" />
                <div className="space-y-12 pb-12">
                  {MOCK_LOGS.map((log) => {
                    const isExpanded = expandedIds.has(log.id);
                    return (
                      <div key={log.id} className="relative flex items-start group">
                        <div className="w-32 pt-1.5 text-right pr-6">
                          <div className="text-xs font-bold text-[#0a1e27]">{log.date}</div>
                          <div className="text-[10px] text-slate-400 font-bold font-mono uppercase tracking-tighter">{log.time}</div>
                        </div>
                        <div className="relative z-10 mx-[-4px] pt-1.5">
                          <div className="w-4 h-4 rounded-full border-2 border-[#0a1e27] bg-white flex items-center justify-center group-hover:bg-[#0a1e27] transition-all">
                            <div className={`w-1.5 h-1.5 rounded-full ${isExpanded ? 'bg-white' : 'bg-[#0a1e27]'}`} />
                          </div>
                        </div>
                        <div className="flex-1 pl-8">
                           <div className="bg-white border border-slate-100 p-4 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] font-black text-[#0a1e27] uppercase tracking-widest">{log.action}</span>
                                <span className="px-2 py-0.5 rounded-[2px] bg-blue-50 text-blue-700 text-[9px] font-bold uppercase tracking-widest">{log.category}</span>
                              </div>
                              <div className="text-xs text-slate-600 leading-relaxed font-medium italic mb-3">"{log.description}"</div>
                              <button onClick={() => toggleExpand(log.id)} className="flex items-center gap-1.5 text-[10px] font-black text-[#8da194] hover:text-[#0a1e27] uppercase tracking-widest transition-colors">
                                {isExpanded ? <><ChevronUp className="w-3 h-3" /> Collapse Data</> : <><ChevronDown className="w-3 h-3" /> Expand Artifact</>}
                              </button>
                              {isExpanded && (
                                <div className="mt-4 pt-4 border-t border-slate-50 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                   <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                                      {Object.entries(log.metadata).map(([k, v]) => (
                                        <div key={k} className="flex flex-col">
                                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{k}</span>
                                          <span className="text-[11px] font-black text-[#0a1e27] font-mono break-all">{String(v)}</span>
                                        </div>
                                      ))}
                                   </div>
                                   <div className="p-2 bg-slate-50 rounded text-[9px] text-slate-400 font-mono italic">
                                      HASH_SHA256: {Math.random().toString(36).substring(2, 15)}
                                   </div>
                                </div>
                              )}
                           </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
