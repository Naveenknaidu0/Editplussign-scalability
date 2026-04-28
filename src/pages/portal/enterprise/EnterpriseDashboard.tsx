import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table } from '../../../components/ui/EnterpriseComponents';
import { ShieldAlert, Activity, CheckCircle2, ChevronRight, CreditCard, Layers } from 'lucide-react';
import { useSystem } from '../../../hooks/useSystem';

export default function EnterpriseDashboard() {
  const navigate = useNavigate();
  const { currentPlan, usage, effectiveFeatures } = useSystem();

  const usageStats = [
    { label: 'Total Usage', value: `${usage.totalPercentage}%`, sub: usage.totalPercentage > 100 ? 'Limit Exceeded' : 'Under Limit', path: '/enterprise/usage', filter: 'all', color: usage.totalPercentage > 100 ? 'text-red-500' : 'text-emerald-600', icon: Activity },
    { label: 'Active Features', value: effectiveFeatures.length.toString(), sub: 'Running', path: '/enterprise/usage', filter: 'active', color: 'text-emerald-600', icon: CheckCircle2 },
    { label: 'Over Limit Features', value: usage.nearLimitCount.toString(), sub: 'Billing Overage', path: '/enterprise/usage', filter: 'overlimit', color: 'text-red-500', icon: Layers },
    { label: 'Plan Status', value: currentPlan?.name.toUpperCase() || 'ENTERPRISE', sub: `Policy: ${currentPlan?.policy || 'Soft'}`, path: '/enterprise/billing', filter: 'none', color: 'text-primary-brand', icon: ShieldAlert },
  ];

  const featureSnapshot = effectiveFeatures.slice(0, 4);
  const isOverLimit = usage.totalPercentage > 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">User Dashboard</h1>
        <p className="text-xs text-slate-500 italic">Enterprise management hub for editplussign {currentPlan?.name}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {usageStats.map((stat) => (
          <Card 
            key={stat.label}
            onClick={() => navigate(stat.path, { state: { filter: stat.filter } })}
            className="p-4 transition-all cursor-pointer hover:shadow-lg group" 
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                stat.color.includes('red') ? 'bg-red-50 text-red-500' : 
                stat.color.includes('emerald') ? 'bg-[#E6F4EA] text-[#849E92]' : 
                'bg-slate-100 text-[#07282E]'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#07282E] truncate">{stat.label}</div>
                <div className="text-[11px] text-slate-400 font-medium truncate">{stat.sub}</div>
              </div>
              <div className={`text-2xl font-black ${
                 stat.color.includes('red') ? 'text-red-500' : 
                 stat.color.includes('emerald') ? 'text-[#849E92]' : 
                 'text-[#07282E]'
              }`}>
                {stat.value.replace('%', '')}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feature Health Snapshot */}
        <Card title="FEATURE HEALTH SNAPSHOT" className="lg:col-span-2">
          <Table headers={['Feature', 'Used', 'Limit', 'Status']}>
            {featureSnapshot.map((feat) => {
              const used = usage.featureUsage[feat.key] || 0;
              const isOver = used > feat.limit;
              return (
                <tr key={feat.key} className="hover:bg-slate-50 border-b border-slate-50 last:border-0">
                  <td className="font-bold text-slate-700 py-3">{feat.name}</td>
                  <td className="py-3">{used}</td>
                  <td className="text-slate-400 py-3">{feat.limit}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-[2px] text-[9px] font-bold uppercase tracking-widest ${
                      !isOver ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {isOver ? 'Over Usage' : 'Active'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </Table>
          <div className="p-3 bg-slate-50/50 border-t border-slate-100">
             <button 
              onClick={() => navigate('/enterprise/usage')}
              className="text-[11px] font-bold text-[#0a1e27] hover:underline flex items-center gap-1 uppercase tracking-wider"
             >
                View Full Usage Details <ChevronRight className="w-3 h-3" />
             </button>
          </div>
        </Card>

        {/* Limit Panel & Actions */}
        <div className="space-y-4">
          {isOverLimit && (
            <Card className="bg-[#D93025] text-white border-none shadow-lg">
              <div className="p-2 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-1.5 rounded">
                    <ShieldAlert className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Usage Notice</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  You have exceeded your usage limit. Additional usage will be billed.
                </p>
                <button 
                  onClick={() => navigate('/enterprise/billing')}
                  className="w-full py-2.5 bg-white text-[#D93025] text-xs font-bold rounded shadow-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" /> VIEW BILLING
                </button>
              </div>
            </Card>
          )}

          <Card title="PLAN RECAP">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-500">CURRENT PLAN</span>
                <span className="text-[11px] font-bold text-[#0a1e27] bg-[#f0f4f7] px-2 py-0.5 rounded">{currentPlan?.name.toUpperCase()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-500">ENFORCEMENT</span>
                <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded uppercase tracking-widest">{currentPlan?.policy} Policy</span>
              </div>
              <div className="pt-2 border-t border-slate-50">
                 <p className="text-[10px] text-slate-400 italic">
                   {currentPlan?.name} accounts are never blocked. Usage beyond agreed limits is automatically tracked and billed at your negotiated overage rate. 
                 </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
