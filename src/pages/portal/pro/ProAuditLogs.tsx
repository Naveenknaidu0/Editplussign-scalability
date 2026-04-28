import React, { useState } from 'react';
import { Card } from '../../../components/ui/EnterpriseComponents';
import { 
  Search, 
  RotateCcw, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  UserCircle, 
  Layers, 
  ShieldCheck,
  Briefcase,
  Building,
  Activity,
  AlertTriangle,
  Zap
} from 'lucide-react';

const CATEGORIES = [
  'Usage Enforcement',
  'Billing Updates',
  'Login Activity',
  'System Sync',
  'Security Updates'
];

const MOCK_LOGS = [
  {
    id: '1',
    date: '04-26-2026',
    time: '12:15',
    user: 'pro_user',
    category: 'Usage Enforcement',
    action: 'Execution Blocked',
    description: 'Document Process Request Blocked. HARD policy limit reached (10/10 docs). Immediate execution rejection triggered.',
    metadata: { feature: 'OCR PDF Processing', limit: 10, consumed: 10, policy: 'HARD' }
  },
  {
    id: '2',
    date: '04-26-2026',
    time: '11:30',
    user: 'pro_user',
    category: 'Usage Enforcement',
    action: 'Threshold Warning',
    description: 'Usage limit warning triggered (82%). Feature: Merge PDF nearing capacity.',
    metadata: { feature: 'Merge PDF', threshold: 0.8, consumed: 412, limit: 500 }
  }
];

export default function ProAuditLogs() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState({
    fromDate: '2026-04-01',
    toDate: '2026-04-26',
    category: 'Usage Enforcement',
    user: 'pro_user'
  });

  const toggleExpand = (id: string) => {
    const newSet = new Set(expandedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedIds(newSet);
  };

  const categoryColors: Record<string, string> = {
    'Usage Enforcement': 'bg-[#D93025]',
    'Billing Updates': 'bg-blue-500',
    'Login Activity': 'bg-[#1E8E3E]',
    'System Sync': 'bg-purple-500',
    'Security Updates': 'bg-orange-500'
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] -m-4">
      <div className="flex h-full gap-6 p-6">
        {/* Left Filter Panel */}
        <div className="w-[300px] shrink-0">
          <Card className="p-5 border-none shadow-sm ring-1 ring-black/5 bg-white h-fit">
            <h2 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
              Audit Filters
              <RotateCcw className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-slate-600" />
            </h2>
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">From Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={filters.fromDate}
                    onChange={(e) => setFilters({...filters, fromDate: e.target.value})}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded focus:border-primary-brand outline-none bg-slate-50/30"
                  />
                  <Calendar className="absolute right-2.5 top-2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">To Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={filters.toDate}
                    onChange={(e) => setFilters({...filters, toDate: e.target.value})}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded focus:border-primary-brand outline-none bg-slate-50/30"
                  />
                  <Calendar className="absolute right-2.5 top-2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="pt-4">
                <button className="w-full py-2.5 bg-primary-brand hover:bg-black text-white text-xs font-bold rounded flex items-center justify-center gap-2 transition-all shadow-sm">
                  <Search className="w-4 h-4" /> Search
                </button>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-50">
               <div className="p-3 bg-orange-50 rounded border border-orange-100">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />
                    <span className="text-[10px] font-bold text-orange-600 uppercase">Pro Policy</span>
                  </div>
                  <p className="text-[10px] text-orange-700/70 italic leading-relaxed">
                    Pro account logs track FUP threshold warnings. Transition from 80% to 100% capacity is strictly recorded.
                  </p>
               </div>
            </div>
          </Card>
        </div>

        {/* Right Content */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <Card className="p-6 border-none shadow-sm ring-1 ring-black/5 bg-white overflow-hidden flex flex-col">
            <div className="grid grid-cols-3 gap-y-4 mb-8">
              <div className="flex items-center gap-3">
                <UserCircle className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Account Holder</div>
                  <div className="text-xs font-bold text-slate-700">pro_user</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Plan Tier</div>
                  <div className="text-xs font-bold text-slate-700">Professional ($49)</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Enforcement</div>
                  <div className="text-xs font-bold text-orange-600">Soft Block (FUP)</div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className="relative">
                <div className="absolute left-[135px] top-6 bottom-6 w-0.5 bg-slate-100" />
                <div className="space-y-12">
                  {MOCK_LOGS.map((log) => {
                    const isExpanded = expandedIds.has(log.id);
                    const colorClass = categoryColors[log.category] || 'bg-slate-500';
                    return (
                      <div key={log.id} className="relative flex items-start group">
                        <div className="w-32 pt-1.5 text-right pr-6">
                          <div className="text-xs font-bold text-slate-600">{log.date}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{log.time}</div>
                        </div>
                        <div className="relative z-10 mx-[-4px] pt-1.5">
                          <div className={`w-4 h-4 rounded-full border-2 border-primary-brand bg-white shadow-sm flex items-center justify-center`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
                          </div>
                        </div>
                        <div className="flex-1 pl-8">
                          <div className="space-y-2">
                             <div className="flex items-center gap-1.5 text-xs">
                                <span className="text-slate-400 font-medium">Updated by</span>
                                <span className="text-slate-700 font-bold">{log.user}</span>
                             </div>
                             <div className={`bg-[#fbfcff] border border-slate-50 p-4 rounded-lg shadow-sm group-hover:shadow-md transition-shadow ${log.action === 'Execution Blocked' ? 'border-red-100 bg-red-50/10' : ''}`}>
                                <div className="text-xs text-slate-600 leading-relaxed font-medium">
                                  {log.description}
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                  <button onClick={() => toggleExpand(log.id)} className="flex items-center gap-1.5 text-[10px] font-bold text-primary-brand hover:underline uppercase tracking-wider">
                                    {isExpanded ? 'Hide' : 'Show Details'}
                                  </button>
                                  {log.action === 'Execution Blocked' && (
                                    <button className="flex items-center gap-1 px-2 py-1 bg-primary-brand text-white text-[9px] font-bold rounded uppercase">
                                      <Zap className="w-3 h-3" /> Upgrade to Enterprise
                                    </button>
                                  )}
                                </div>
                                {isExpanded && (
                                  <div className="mt-4 pt-4 border-t border-slate-100">
                                    <pre className="text-[10px] bg-slate-50 p-3 rounded overflow-x-auto font-mono text-slate-600">
                                      {JSON.stringify(log.metadata, null, 2)}
                                    </pre>
                                  </div>
                                )}
                             </div>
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
