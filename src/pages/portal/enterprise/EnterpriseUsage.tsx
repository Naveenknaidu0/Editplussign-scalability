import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, Table, FilterBar, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { Lock, Zap, HelpCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useSystem } from '../../../hooks/useSystem';

export default function EnterpriseUsage() {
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
    const status = ratio >= 1 ? 'overlimit' : ratio >= 0.8 ? 'warning' : 'active';
    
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
      alert('Enterprise usage audit logs exported as encrypted PDF.');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">Feature Usage & Limits</h1>
          <p className="text-xs text-slate-500 italic">Real-time resource consumption tracking for ENTERPRISE tier</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" className="px-3 py-1.5 h-auto uppercase tracking-widest text-[10px]" onClick={handleExport} disabled={isExporting}>
               {isExporting ? 'Exporting...' : 'Export Audit Logs'} <Zap className="w-3.5 h-3.5" />
            </Button>
            <Button className="px-3 py-1.5 h-auto uppercase tracking-widest text-[10px]" onClick={() => setIsPolicyOpen(true)}>
               CONTRACT POLICY <HelpCircle className="w-3.5 h-3.5" />
            </Button>
        </div>
      </div>

      <Dialog isOpen={isPolicyOpen} onClose={() => setIsPolicyOpen(false)} title="Enterprise Contract Engine">
        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-blue-100 bg-blue-50/50">
            <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">Enterprise Soft Enforcement</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-tight">Active Service Continuity</div>
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">Your <strong>SOFT</strong> policy engine ensures zero service locks. Operations continue uninterrupted regardless of consumption volume.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-tight">Post-Consumption Billing</div>
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">Usage above the baseline quota is automatically calculated and billed monthly at your negotiated contractual rates.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 font-medium p-2 italic leading-relaxed">
            * Overage rates are defined per-feature in your master service agreement. Contact your Concierge manager for custom allotment adjustments.
          </div>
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
            { label: 'Overlimit', value: 'overlimit' }
          ]}
        />
        <Table headers={['FEATURE', 'USED', 'TASK LIMIT', 'SIZE LIMIT', 'STATUS', 'ACTION']}>
          {filteredFeatures.map((feat) => {
            const currentUsed = usage.featureUsage[feat.key] || 0;
            const ratio = feat.limit > 0 ? currentUsed / feat.limit : 0;
            const isOver = currentUsed >= feat.limit;
            const isWarning = feat.limit > 0 && ratio >= 0.8 && ratio < 1;
            const isToggle = feat.unit === 'Toggle';

            return (
              <tr key={feat.key} className="hover:bg-slate-50 group border-b border-slate-50 last:border-0">
                <td className="py-4 px-1">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700 text-xs">{feat.name}</span>
                    <span className="text-[9px] text-slate-400 font-medium">{feat.description}</span>
                  </div>
                </td>
                <td className="py-4 font-mono text-[11px] font-bold text-primary-brand">{isToggle ? (currentUsed > 0 ? 'ON' : 'OFF') : `${currentUsed} ${feat.unit}`}</td>
                <td className="py-4 font-mono text-[11px] text-slate-400">{feat.limit || '-'}</td>
                <td className="py-4 font-mono text-[11px] text-slate-400">{feat.sizeLimit ? (feat.sizeLimit >= 1024 ? `${feat.sizeLimit / 1024} GB` : `${feat.sizeLimit} MB`) : '-'}</td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-[2px] text-[9px] font-bold uppercase tracking-widest ${
                      isOver ? 'bg-blue-50 text-blue-600' : 
                      isWarning ? 'bg-orange-50 text-orange-600' : 
                      'bg-emerald-50 text-emerald-600'
                    }`}>
                      {isOver ? 'Overage' : isWarning ? 'Warning' : 'Active'}
                    </span>
                  </div>
                </td>
                <td className="py-4 text-right pr-4">
                  <Button 
                    onClick={() => executeFeature(feat.key)}
                    className="h-8 px-3 ml-auto"
                  >
                    Execute
                  </Button>
                </td>
              </tr>
            );
          })}
          {filteredFeatures.length === 0 && (
            <tr>
              <td colSpan={6} className="py-20 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                No matching features found
              </td>
            </tr>
          )}
        </Table>
      </Card>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="PLAN RESTRICTIONS" className="bg-slate-50/30">
          <div className="space-y-4">
             <div className="p-3 bg-white border border-slate-100 rounded flex gap-3">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Continuity Guarantee</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                    Enterprise contracts include an "Always-On" policy. Access to core features will never be restricted due to usage thresholds. 
                  </p>
                </div>
             </div>
             <div className="p-3 bg-white border border-slate-100 rounded flex gap-3">
                <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Billing Impact</span>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed italic">
                    Overage consumption is billed at the beginning of the next cycle according to the negotiated unit rates.
                  </p>
                </div>
             </div>
          </div>
        </Card>

        <Card title="BILLING OVERVIEW" className="border-blue-100 bg-blue-50/20">
           <div className="flex flex-col h-full justify-between">
              <p className="text-xs text-slate-700 font-medium leading-loose mb-6">
                 Your organization is operating under a Soft-Enforcement policy. Please review the Enterprise billing dashboard for real-time cost estimations.
              </p>
              <Button 
                onClick={() => navigate('/enterprise/billing')}
                className="w-full py-3"
              >
                <Zap className="w-4 h-4" /> View Enterprise Billing
              </Button>
           </div>
        </Card>
      </div>
    </div>
  );
}
