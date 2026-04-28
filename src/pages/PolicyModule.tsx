import React from 'react';
import { Card, Table, Button } from '../components/ui/EnterpriseComponents';
import { 
  ToggleLeft, 
  ToggleRight, 
  ShieldCheck, 
  Zap, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  PlayCircle,
  Settings2,
  BellRing,
  MousePointerClick
} from 'lucide-react';
import { useSystem } from '../hooks/useSystem';
import { systemService, PolicyType } from '../services/system.service';

export default function PolicyModule() {
  const { plans, fupThreshold, updateFupThreshold } = useSystem();

  const getPlanByPolicy = (policy: PolicyType) => {
    return plans.find(p => p.policy === policy);
  };

  const updatePolicy = (planId: string, policy: PolicyType) => {
    systemService.updatePlanPolicy(planId, policy);
  };

  const hardPlan = getPlanByPolicy(PolicyType.HARD) || plans.find(p => p.id === 'plan_basic');
  const fupPlan = getPlanByPolicy(PolicyType.FUP) || plans.find(p => p.id === 'plan_pro');
  const softPlan = getPlanByPolicy(PolicyType.SOFT) || plans.find(p => p.id === 'plan_enterprise');

  return (
    <div className="space-y-6">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">Policy Engine & Enforcement</h1>
          <p className="text-xs text-slate-500 italic">Configure automated enforcement triggers, warning thresholds, and metered billing gates.</p>
        </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* HARD Policy Config */}
        <Card className="relative overflow-hidden border-t-4 border-red-500">
          <div className="p-5 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">HARD POLICY</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Strict Enforcement</p>
                </div>
              </div>
              <span className="text-[9px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded italic">Locked</span>
            </div>

            <div className="space-y-5 flex-grow">
               <div className="space-y-2">
                 <div className="flex justify-between items-center">
                   <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                     <AlertCircle className="w-3.5 h-3.5" /> Stop at 100%
                   </span>
                   <ToggleRight className="w-7 h-7 text-red-500" />
                 </div>
                 <p className="text-[10px] text-slate-400 leading-tight">Immediately block API and manual execution when feature limit is reached.</p>
               </div>

               <div className="space-y-2">
                 <div className="flex justify-between items-center opacity-50">
                   <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                     <BellRing className="w-3.5 h-3.5" /> Warning Threshold
                   </span>
                   <ToggleLeft className="w-7 h-7 text-slate-300" />
                 </div>
                 <p className="text-[10px] text-slate-400 leading-tight">No warnings are issued. Access is binary (Active / Blocked).</p>
               </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50">
              <label className="text-[9px] font-bold text-slate-400 uppercase mb-2 block">Assigned To</label>
              <select 
                className="w-full text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 p-2 rounded outline-none"
                value={hardPlan?.id}
                onChange={(e) => updatePolicy(e.target.value, PolicyType.HARD)}
              >
                {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
        </Card>

        {/* FUP Policy Config */}
        <Card className="relative overflow-hidden border-t-4 border-orange-500">
          <div className="p-5 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">FUP POLICY</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fair Usage Patterns</p>
                </div>
              </div>
              <span className="text-[9px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded italic">Dynamic</span>
            </div>

            <div className="space-y-5 flex-grow">
               <div className="space-y-4">
                 <div className="space-y-2">
                   <div className="flex justify-between items-center">
                     <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                       <BellRing className="w-3.5 h-3.5" /> {fupThreshold}% Threshold Alert
                     </span>
                     <ToggleRight className="w-7 h-7 text-orange-500" />
                   </div>
                   <div className="space-y-3">
                     <input 
                        type="range"
                        min="50"
                        max="95"
                        step="5"
                        value={fupThreshold}
                        onChange={(e) => updateFupThreshold(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
                     />
                     <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                        <div className="bg-orange-500 h-full transition-all duration-300" style={{ width: `${fupThreshold}%` }} />
                     </div>
                   </div>
                   <p className="text-[10px] text-slate-400 leading-tight">Issue "Warning" status logs and UI alerts when usage crosses {fupThreshold}%.</p>
                 </div>
               </div>

               <div className="space-y-2">
                 <div className="flex justify-between items-center">
                   <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                     <AlertCircle className="w-3.5 h-3.5" /> Hard Block at 100%
                   </span>
                   <ToggleRight className="w-7 h-7 text-orange-500" />
                 </div>
                 <p className="text-[10px] text-slate-400 leading-tight">Enforcement remains strict once the final capacity is exhausted.</p>
               </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50">
              <label className="text-[9px] font-bold text-slate-400 uppercase mb-2 block">Assigned To</label>
              <select 
                className="w-full text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 p-2 rounded outline-none"
                value={fupPlan?.id}
                onChange={(e) => updatePolicy(e.target.value, PolicyType.FUP)}
              >
                {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
        </Card>

        {/* SOFT Policy Config */}
        <Card className="relative overflow-hidden border-t-4 border-primary-brand">
          <div className="p-5 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-primary-brand" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">SOFT POLICY</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Metered / Elastic</p>
                </div>
              </div>
              <span className="text-[9px] font-bold bg-blue-100 text-primary-brand px-2 py-0.5 rounded italic">Premium</span>
            </div>

            <div className="space-y-5 flex-grow">
               <div className="space-y-2">
                 <div className="flex justify-between items-center">
                   <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                     <MousePointerClick className="w-3.5 h-3.5" /> Allow Overages
                   </span>
                   <ToggleRight className="w-7 h-7 text-primary-brand" />
                 </div>
                 <p className="text-[10px] text-slate-400 leading-tight">Never block production execution. Usage beyond limits is silently recorded.</p>
               </div>

               <div className="space-y-2">
                 <div className="flex justify-between items-center">
                   <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                     <Settings2 className="w-3.5 h-3.5" /> Metered Billing Gate
                   </span>
                   <ToggleRight className="w-7 h-7 text-primary-brand" />
                 </div>
                 <div className="flex items-center justify-between text-[10px] font-bold text-primary-brand bg-blue-50 p-2 rounded border border-dashed border-primary-brand/20">
                    <span>Overage Fee</span>
                    <span>$0.05 / Unit</span>
                 </div>
                 <p className="text-[10px] text-slate-400 leading-tight">Trigger billing calculation events immediately upon limit breach.</p>
               </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50">
              <label className="text-[9px] font-bold text-slate-400 uppercase mb-2 block">Assigned To</label>
              <select 
                className="w-full text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 p-2 rounded outline-none"
                value={softPlan?.id}
                onChange={(e) => updatePolicy(e.target.value, PolicyType.SOFT)}
              >
                {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
        </Card>
      </div>

      <Card title="ACTIVE POLICY RULES OVERVIEW">
        <Table headers={['TRIGGER', 'AFFECTED TIER', 'ACTION', 'BEHAVIOR SUMMARY']}>
           <tr className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
              <td className="py-4 px-4 text-xs font-bold text-slate-700">Limit Exhaustion</td>
              <td className="py-4 px-4"><span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold uppercase">{hardPlan?.name}</span></td>
              <td className="py-4 px-4 text-[10px] text-red-600 font-bold uppercase tracking-tighter italic">Hard Block</td>
              <td className="py-4 px-4 text-[10px] text-slate-500 italic leading-snug">Execution return HTTP 403 instantly. Block UI elements.</td>
           </tr>
           <tr className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
              <td className="py-4 px-4 text-xs font-bold text-slate-700">{fupThreshold}% Utilization</td>
              <td className="py-4 px-4"><span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700 text-[10px] font-bold uppercase">{fupPlan?.name}</span></td>
              <td className="py-4 px-4 text-[10px] text-orange-600 font-bold uppercase tracking-tighter italic">Soft Warning</td>
              <td className="py-4 px-4 text-[10px] text-slate-500 italic leading-snug">Generate Audit Log event status "WARNING". Notify via Dashboard.</td>
           </tr>
           <tr className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
              <td className="py-4 px-4 text-xs font-bold text-slate-700">Metered Breach</td>
              <td className="py-4 px-4"><span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold uppercase">{softPlan?.name}</span></td>
              <td className="py-4 px-4 text-[10px] text-primary-brand font-bold uppercase tracking-tighter italic">Overage Trigger</td>
              <td className="py-4 px-4 text-[10px] text-slate-500 italic leading-snug">Allow execution. Record overage count. Dispatch billing signal.</td>
           </tr>
        </Table>
      </Card>
    </div>
  );
}
