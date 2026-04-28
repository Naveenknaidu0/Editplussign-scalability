import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, Table, FilterBar, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { Lock, Zap, HelpCircle, AlertCircle } from 'lucide-react';
import { useSystem } from '../../../hooks/useSystem';

export default function BasicUsage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { features, usage, executeFeature } = useSystem();
  
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (location.state?.filter) {
      setFilter(location.state.filter);
    }
  }, [location.state]);

  const filteredFeatures = features.filter(feat => {
    const currentUsed = usage.featureUsage[feat.key] || 0;
    const ratio = feat.limit > 0 ? currentUsed / feat.limit : 0;
    const status = ratio >= 1 ? 'blocked' : ratio >= 0.8 ? 'warning' : 'active';
    
    const matchesFilter = filter === 'all' || status === filter;
    const matchesSearch = feat.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const [isExporting, setIsExporting] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Usage data exported successfully as CSV.');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">Feature Usage & Limits</h1>
          <p className="text-xs text-slate-500 italic">Real-time resource consumption tracking for BASIC tier</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" className="px-3 py-1.5 h-auto uppercase tracking-widest text-[10px]" onClick={handleExport} disabled={isExporting}>
               {isExporting ? 'Exporting...' : 'Export Data'} <Zap className="w-3.5 h-3.5" />
            </Button>
            <Button className="px-3 py-1.5 h-auto uppercase tracking-widest text-[10px]" onClick={() => setIsPolicyOpen(true)}>
               USAGE POLICY <HelpCircle className="w-3.5 h-3.5" />
            </Button>
        </div>
      </div>

      <Dialog isOpen={isPolicyOpen} onClose={() => setIsPolicyOpen(false)} title="Usage Policy Engine">
        <div className="space-y-4">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Hard Block Enforcement</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-4">
              Your account is on the <strong>{usage.isBlocked ? 'THROTTLED' : 'BASIC'}</strong> plan. 
              The <strong>HARD</strong> policy engine is active:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="w-3 h-3 text-red-600" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-700">Strict Capacity Limit</div>
                  <p className="text-[9px] text-slate-500 italic">Every execution is monitored. Access is hard-revoked exactly at 100% usage.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertCircle className="w-3 h-3 text-orange-600" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-700">Pre-Block Alerts</div>
                  <p className="text-[9px] text-slate-500 italic">System notifications are generated at 80% to prevent service interruption.</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 font-medium italic">
            * Basic tier does not support overage consumption. Once blocked, features remain disabled until the next reset.
          </p>
        </div>
      </Dialog>

      <Card title="RESOURCE UTILIZATION MATRIX">
        <FilterBar 
          activeFilter={filter}
          onFilterChange={setFilter}
          onSearch={setSearchTerm}
          options={[
            { label: 'All Features', value: 'all' },
            { label: 'Active', value: 'active' },
            { label: 'Warning', value: 'warning' },
            { label: 'Blocked', value: 'blocked' }
          ]}
        />
        <Table headers={['FEATURE', 'USED', 'TASK LIMIT', 'SIZE LIMIT', 'STATUS', 'ACTION']}>
          {filteredFeatures.map((feat) => {
            const currentUsed = usage.featureUsage[feat.key] || 0;
            const ratio = feat.limit > 0 ? currentUsed / feat.limit : 0;
            const isBlocked = feat.limit > 0 && ratio >= 1;
            const isWarning = feat.limit > 0 && ratio >= 0.8 && ratio < 1;
            const isToggle = feat.unit === 'Toggle';

            return (
              <tr key={feat.key} className="hover:bg-slate-50 group border-b border-slate-50 last:border-0">
                <td className="py-4">
                  <div className="flex flex-col px-1">
                    <span className="font-bold text-slate-700 text-xs">{feat.name}</span>
                    <span className="text-[9px] text-slate-400 font-medium">{feat.description}</span>
                  </div>
                </td>
                <td className="py-4 font-mono text-[11px] font-bold text-primary-brand">{isToggle ? (currentUsed > 0 ? 'ON' : 'OFF') : `${currentUsed} ${feat.unit}`}</td>
                <td className="py-4 font-mono text-[11px] text-slate-400">{feat.limit || '-'}</td>
                <td className="py-4 font-mono text-[11px] text-slate-400">{feat.sizeLimit ? `${feat.sizeLimit} MB` : '-'}</td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-[2px] text-[9px] font-bold uppercase tracking-widest ${
                      isBlocked ? 'bg-red-50 text-red-600' : 
                      isWarning ? 'bg-orange-50 text-orange-600' : 
                      'bg-emerald-50 text-emerald-600'
                    }`}>
                      {isBlocked ? 'Blocked' : isWarning ? 'Warning' : 'Active'}
                    </span>
                  </div>
                </td>
                <td className="py-4 text-right pr-4">
                  {isBlocked ? (
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold bg-[#f1f5f9] text-slate-400 rounded border border-slate-200 cursor-not-allowed uppercase tracking-widest ml-auto">
                      <Lock className="w-3 h-3" /> Locked
                    </button>
                  ) : (
                    <Button 
                      onClick={() => executeFeature(feat.key)}
                      className="h-8 px-3 ml-auto"
                    >
                      Execute
                    </Button>
                  )}
                </td>
              </tr>
            );
          })}
          {filteredFeatures.length === 0 && (
            <tr>
              <td colSpan={6} className="py-20 text-center">
                <div className="flex flex-col items-center gap-2 opacity-30">
                  <Zap className="w-8 h-8" />
                  <span className="text-xs font-bold uppercase tracking-widest">No matching features found</span>
                </div>
              </td>
            </tr>
          )}
        </Table>
      </Card>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="PLAN RESTRICTIONS" className="bg-slate-50/30">
          <div className="space-y-4">
             <div className="p-3 bg-white border border-slate-100 rounded flex gap-3">
                <AlertCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Threshold Warnings</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                    Automated warnings are triggered at 80% capacity. You are currently receiving alerts for {features.filter(f => (usage.featureUsage[f.key] || 0) / f.limit >= 0.8 && (usage.featureUsage[f.key] || 0) / f.limit < 1).length} features.
                  </p>
                </div>
             </div>
             <div className="p-3 bg-white border border-slate-100 rounded flex gap-3">
                <Lock className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Hard Block Status</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                    Once 100% consumption is reached, access to the specific feature is revoked until the next billing cycle or upgrade.
                  </p>
                </div>
             </div>
          </div>
        </Card>

        <Card title="RECOMMENDED ACTION" className="border-orange-100 bg-orange-50/20">
           <div className="flex flex-col h-full justify-between">
              <p className="text-xs text-slate-700 font-medium leading-loose mb-6">
                 Limit reached. Upgrade required. Transitioning to Professional tier unlocks 10x capacity and automated usage notifications.
              </p>
              <Button 
                onClick={() => navigate('/basic/billing')}
                className="w-full py-3"
              >
                <Zap className="w-4 h-4" /> Upgrade to Pro Plan
              </Button>
           </div>
        </Card>
      </div>
    </div>
  );
}
