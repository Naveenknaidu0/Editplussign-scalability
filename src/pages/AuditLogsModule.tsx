import React, { useState, useMemo } from 'react';
import { Card, Button } from '../components/ui/EnterpriseComponents';
import { 
  Search, 
  X, 
  Calendar, 
  User, 
  Building2, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  Search as SearchIcon,
  RotateCcw,
  UserCircle,
  Briefcase,
  ShieldCheck,
  Building
} from 'lucide-react';
import { useSystem } from '../hooks/useSystem';

// Types
type Category = 'PLAN' | 'ORGANIZATION' | 'BILLING' | 'USER' | 'POLICY' | 'SYSTEM';

const CATEGORIES: Category[] = [
  'PLAN',
  'ORGANIZATION',
  'BILLING',
  'USER',
  'POLICY',
  'SYSTEM'
];

export default function AuditLogsModule() {
  const { auditLogs } = useSystem();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState({
    fromDate: '2026-01-01',
    toDate: '2026-12-31',
    category: 'All',
    user: 'All'
  });

  const toggleExpand = (id: string) => {
    const newSet = new Set(expandedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedIds(newSet);
  };

  const statusColors: Record<string, string> = {
    'SUCCESS': 'bg-emerald-500',
    'WARNING': 'bg-orange-500',
    'ERROR': 'bg-red-500'
  };

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesCategory = filters.category === 'All' || log.category === filters.category;
      const matchesUser = filters.user === 'All' || log.user === filters.user;
      return matchesCategory && matchesUser;
    });
  }, [auditLogs, filters]);

  const uniqueUsers = Array.from(new Set(auditLogs.map(l => l.user)));

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa]">
      <div className="flex h-full gap-6 p-6">
        
        {/* Left Filter Panel */}
        <div className="w-[300px] shrink-0 flex flex-col gap-4">
          <Card className="p-5 border-none shadow-sm ring-1 ring-black/5 bg-white h-fit">
            <h2 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
              Audit Log Filters
              <RotateCcw className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-slate-600" />
            </h2>
            
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Category Name</label>
                <div className="relative">
                  <select 
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded focus:border-accent-brand focus:ring-0 outline-none appearance-none bg-slate-50/30"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase">User</label>
                <div className="relative">
                  <select 
                    value={filters.user}
                    onChange={(e) => setFilters({...filters, user: e.target.value})}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded focus:border-accent-brand focus:ring-0 outline-none appearance-none bg-slate-50/30"
                  >
                    <option value="All">All Users</option>
                    {uniqueUsers.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-2.5 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full">
                  <SearchIcon className="w-4 h-4" /> Apply Filters
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Timeline View */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          <Card className="p-6 border-none shadow-sm ring-1 ring-black/5 bg-white overflow-hidden flex flex-col">
            
            {/* Context Info Header */}
            <div className="grid grid-cols-3 gap-y-4 mb-8">
              <div className="flex items-center gap-3">
                <UserCircle className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">System Role</div>
                  <div className="text-xs font-bold text-slate-700">SUPER_ADMIN</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Status</div>
                  <div className="text-xs font-bold text-emerald-600">CONNECTED</div>
                </div>
              </div>
            </div>

            <div className="text-xs font-bold text-slate-400 border-b border-slate-100 pb-4 mb-6">
              Total Records : {filteredLogs.length}
            </div>

            {/* Timeline List */}
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-[135px] top-6 bottom-6 w-0.5 bg-slate-100" />

                <div className="space-y-12">
                  {filteredLogs.map((log) => {
                    const isExpanded = expandedIds.has(log.id);
                    const colorClass = statusColors[log.status] || 'bg-slate-500';

                    return (
                      <div key={log.id} className="relative flex items-start group">
                        {/* Time Column */}
                        <div className="w-32 pt-1.5 text-right pr-6">
                          <div className="text-xs font-bold text-slate-600">{log.date}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{log.time}</div>
                        </div>

                        {/* Node */}
                        <div className="relative z-10 mx-[-4px] pt-1.5">
                          <div className="w-4 h-4 rounded-full border-2 border-primary-brand bg-white shadow-sm flex items-center justify-center">
                            <div className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
                          </div>
                        </div>

                        {/* Content Card */}
                        <div className="flex-1 pl-8">
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-xs">
                              <span className="text-[10px] text-primary-brand font-bold uppercase tracking-widest px-1.5 py-0.5 bg-slate-50 rounded italic">{log.category}</span>
                              <span className="text-slate-400 font-medium">by</span>
                              <span className="text-slate-700 font-bold">{log.user}</span>
                              {log.orgId && (
                                <>
                                  <span className="text-slate-400 font-medium ml-1">Org:</span>
                                  <span className="text-slate-700 font-bold uppercase underline decoration-slate-200 underline-offset-2">{log.orgId}</span>
                                </>
                              )}
                            </div>

                            <div className="bg-[#fbfcff] border border-slate-50 p-4 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                              <div className="text-sm font-bold text-[#0a1e27] mb-1">{log.action}</div>
                              <div className="text-xs text-slate-600 leading-relaxed font-medium">
                                {log.description}
                              </div>
                              
                              {log.metadata && Object.keys(log.metadata).length > 0 && (
                                <button 
                                  onClick={() => toggleExpand(log.id)}
                                  className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-accent-brand hover:underline uppercase tracking-wider"
                                >
                                  {isExpanded ? (
                                    <>Hide Details <ChevronUp className="w-3 h-3" /></>
                                  ) : (
                                    <>Show Details <ChevronDown className="w-3 h-3" /></>
                                  )}
                                </button>
                              )}

                              {isExpanded && log.metadata && (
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
                  
                  {filteredLogs.length === 0 && (
                    <div className="py-20 text-center text-slate-400 italic text-xs">
                       No audit logs found matching the filters.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
