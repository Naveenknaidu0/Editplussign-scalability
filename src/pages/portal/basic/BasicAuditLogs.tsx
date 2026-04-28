import React, { useState } from 'react';
import { Card } from '../../../components/ui/EnterpriseComponents';
import { 
  RotateCcw, 
  Calendar, 
  UserCircle, 
  Layers, 
  Building2,
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const MOCK_LOGS = [
  {
    id: '1',
    date: '04-26-2026',
    time: '11:00',
    user: 'basic_user_1',
    category: 'Login',
    action: 'Login Success',
    description: 'User logged in via standard authentication.',
    metadata: { browser: 'Chrome', ip: '127.0.0.1' }
  },
  {
    id: '2',
    date: '04-22-2026',
    time: '09:15',
    user: 'system',
    category: 'Billing',
    action: 'Free Tier Confirmed',
    description: 'Account eligibility for Free Lifetime tier verified.',
    metadata: { eligibility: 'Verified', renewalDate: '2026-05-22' }
  }
];

export default function BasicAuditLogs() {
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
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            </h2>
            <div className="space-y-4">
               <div>
                 <label className="text-[10px] font-bold text-slate-500 uppercase">From Date</label>
                 <div className="relative mt-1">
                   <input type="date" className="w-full px-3 py-2 text-xs border border-slate-200 rounded outline-none" defaultValue="2026-04-01" />
                   <Calendar className="absolute right-2.5 top-2 w-4 h-4 text-slate-400 pointer-events-none" />
                 </div>
               </div>
               <button className="w-full py-2.5 bg-primary-brand text-white text-xs font-bold rounded shadow-sm flex items-center justify-center gap-2">
                 <Search className="w-4 h-4" /> Filter Logs
               </button>
            </div>
          </Card>
        </div>

        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <Card className="p-6 border-none shadow-sm ring-1 ring-black/5 bg-white overflow-hidden flex flex-col">
            <div className="grid grid-cols-3 gap-y-4 mb-8">
              <div className="flex items-center gap-3">
                <UserCircle className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">User</div>
                  <div className="text-xs font-bold text-slate-700">basic_user_1</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Plan</div>
                  <div className="text-xs font-bold text-slate-700">Basic Free</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Company</div>
                  <div className="text-xs font-bold text-slate-700">Personal</div>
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
                          <div className="text-xs font-bold text-slate-600">{log.date}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{log.time}</div>
                        </div>
                        <div className="relative z-10 mx-[-4px] pt-1.5">
                          <div className="w-4 h-4 rounded-full border-2 border-primary-brand bg-white flex items-center justify-center">
                            <div className={`w-1.5 h-1.5 rounded-full ${log.category === 'Billing' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                          </div>
                        </div>
                        <div className="flex-1 pl-8">
                           <div className="bg-[#fbfcff] border border-slate-50 p-4 rounded-lg shadow-sm">
                              <div className="text-xs font-bold text-slate-700 mb-1">{log.action}</div>
                              <div className="text-xs text-slate-600 italic mb-2">"{log.description}"</div>
                              <button onClick={() => toggleExpand(log.id)} className="flex items-center gap-1.5 text-[10px] font-bold text-primary-brand hover:underline uppercase tracking-wider">
                                {isExpanded ? <><ChevronUp className="w-3 h-3" /> Hide</> : <><ChevronDown className="w-3 h-3" /> Details</>}
                              </button>
                              {isExpanded && (
                                <pre className="mt-3 text-[10px] bg-slate-50 p-2 rounded overflow-x-auto font-mono text-slate-500">
                                  {JSON.stringify(log.metadata, null, 2)}
                                </pre>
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
