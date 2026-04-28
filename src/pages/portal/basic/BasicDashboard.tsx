import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table } from '../../../components/ui/EnterpriseComponents';
import { ShieldAlert, Activity, Lock, CheckCircle2, ChevronRight, ArrowUpCircle, AlertTriangle } from 'lucide-react';
import { useSystem } from '../../../hooks/useSystem';

export default function BasicDashboard() {
  const navigate = useNavigate();
  const { currentPlan, usage, effectiveFeatures, executeFeature } = useSystem();

  const usageStats = [
    { label: 'Total Usage', value: `${usage.totalPercentage}%`, sub: `Policy: ${currentPlan?.policy || 'HARD'}`, path: '/app/usage', filter: 'all', color: 'text-orange-600', icon: Activity },
    { label: 'Active Features', value: effectiveFeatures.length.toString(), sub: 'Running', path: '/app/usage', filter: 'active', color: 'text-emerald-600', icon: CheckCircle2 },
    { label: 'Near Limit Features', value: usage.nearLimitCount.toString(), sub: 'Warning Active', path: '/app/usage', filter: 'warning', color: 'text-orange-500', icon: AlertTriangle },
    { label: 'Plan Status', value: currentPlan?.name.toUpperCase() || 'BASIC', sub: usage.isBlocked ? 'Hard Block Active' : 'Normal', path: '/app/billing', filter: 'none', color: 'text-primary-brand', icon: ShieldAlert },
  ];

  const featureSnapshot = effectiveFeatures.slice(0, 4);

  const isLimitReached = usage.isBlocked;
  const isNearLimit = usage.nearLimitCount > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">User Dashboard</h1>
        <p className="text-xs text-slate-500 italic">Self-service portal for editplussign {currentPlan?.name} tier</p>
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
                stat.color.includes('orange') ? 'bg-[#FBE6C9] text-[#F0B37E]' : 
                stat.color.includes('emerald') ? 'bg-[#E6F4EA] text-[#849E92]' : 
                'bg-slate-100 text-primary-brand'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-bold text-[#07282E] truncate">{stat.label}</div>
                <div className="text-[11px] text-slate-400 font-medium truncate">{stat.sub}</div>
              </div>
              <div className={`text-2xl font-black ${
                 stat.color.includes('orange') ? 'text-[#F0B37E]' : 
                 stat.color.includes('emerald') ? 'text-[#849E92]' : 
                 'text-primary-brand'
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
              const status = used >= feat.limit ? 'Blocked' : used >= feat.limit * 0.8 ? 'Warning' : 'Active';
              return (
                <tr key={feat.key} className="hover:bg-slate-50 border-b border-slate-50 last:border-0">
                  <td className="font-bold text-slate-700 py-3">{feat.name}</td>
                  <td className="py-3">{used}</td>
                  <td className="text-slate-400 py-3">{feat.limit}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      status === 'Active' ? 'bg-[#E6F4EA] text-[#1E8E3E]' : 
                      status === 'Warning' ? 'bg-orange-50 text-orange-600' :
                      'bg-[#FCE8E8] text-[#D93025]'
                    }`}>
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </Table>
          <div className="p-3 bg-slate-50/50 border-t border-slate-100">
             <button 
              onClick={() => navigate('/app/usage')}
              className="text-[11px] font-bold text-[#0a1e27] hover:underline flex items-center gap-1 uppercase tracking-wider"
             >
               View Full Usage Details <ChevronRight className="w-3 h-3" />
             </button>
          </div>
        </Card>

        {/* Limit Panel & Actions */}
        <div className="space-y-6">
          <Card title="ACTION CENTER" className="bg-[#fbfcff] border-primary-brand/10">
            <div className="space-y-3">
               <p className="text-[10px] text-slate-500 italic mb-2">Simulate feature execution to see policy enforcement in real-time.</p>
               <div className="grid grid-cols-1 gap-2">
                 {effectiveFeatures.slice(0, 3).map(feat => (
                   <button 
                     key={feat.key}
                     onClick={() => executeFeature(feat.key)}
                     disabled={usage.isBlocked && currentPlan.policy === 'HARD'}
                     className={`flex items-center justify-between p-3 rounded border transition-all text-left ${
                       usage.isBlocked && currentPlan.policy === 'HARD' ? 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed' : 'bg-white border-slate-100 hover:border-primary-brand hover:shadow-sm'
                     }`}
                   >
                     <div className="flex flex-col">
                       <span className="text-[11px] font-bold text-slate-700">{feat.name}</span>
                       <span className="text-[9px] text-slate-400">Used: {usage.featureUsage[feat.key] || 0} / {feat.limit}</span>
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-300" />
                   </button>
                 ))}
               </div>
               <button 
                  onClick={() => navigate('/app/usage')}
                  className="w-full mt-2 py-2 text-[10px] font-bold text-primary-brand uppercase tracking-widest border border-dashed border-primary-brand/30 rounded hover:bg-primary-brand/5"
               >
                 View All Features
               </button>
            </div>
          </Card>

          {isLimitReached ? (
            <Card className="bg-[#D93025] text-white border-none shadow-lg">
              <div className="p-2 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-1.5 rounded">
                    <ShieldAlert className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Usage Alert</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  Limit reached. Upgrade required to continue.
                </p>
                <button 
                  onClick={() => navigate('/app/billing')}
                  className="w-full py-2.5 bg-white text-[#D93025] text-xs font-bold rounded shadow-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowUpCircle className="w-4 h-4" /> UPGRADE PLAN
                </button>
              </div>
            </Card>
          ) : isNearLimit && (
            <Card className="bg-orange-600 text-white border-none shadow-lg">
              <div className="p-2 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-1.5 rounded">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Warning</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  You are nearing your usage limit for some features.
                </p>
                <button 
                   onClick={() => navigate('/app/billing')}
                  className="w-full py-2.5 bg-white text-orange-600 text-xs font-bold rounded shadow-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowUpCircle className="w-4 h-4" /> UPGRADE PLAN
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
                <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded uppercase tracking-widest">{currentPlan?.policy} Block</span>
              </div>
              <div className="pt-2 border-t border-slate-50">
                 <p className="text-[10px] text-slate-400 italic">
                   {currentPlan?.name} plan includes {currentPlan?.policy} Enforcement. All features are blocked immediately upon reaching usage limits. 
                 </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
