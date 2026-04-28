import React, { useState } from 'react';
import { Card, Table, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { CreditCard, Check, ShieldCheck, Zap, ArrowRight, Building, Globe, HelpCircle, Settings2 } from 'lucide-react';

export default function ProBilling() {
  const [loading, setLoading] = useState<string | null>(null);
  const [isManaging, setIsManaging] = useState(false);
  const [currentPlan, setCurrentPlan] = useState({
    name: 'Pro',
    price: '$49',
    cycle: 'Monthly Cycle',
    users: '25 Users',
    storage: '4 GB',
    status: 'ACTIVE'
  });

  const upgradeOptions = [
    {
      type: 'ENTERPRISE',
      icon: Building,
      price: 'Custom',
      period: 'per year',
      color: 'blue',
      features: [
        '30+ Users (Unlimited)',
        'Unlimited Documents',
        'Dedicated Manager',
        'Advanced Workflows',
        'File size up to 6 GB',
        'Custom SSO & Security'
      ]
    }
  ];

  const selectPlan = (plan: string) => {
    setLoading(plan);
    setTimeout(() => {
      setLoading(null);
      alert(`${plan} upgrade request sent to account manager.`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Billing & Subscription</h1>
        <p className="text-xs text-slate-500 italic">Manage your professional tier subscription and payments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Subscription Detail */}
        <div className="lg:col-span-1 space-y-6">
           <Card className="border-t-4 border-[#0a1e27] shadow-lg">
             <div className="flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-[#f0f4f7] rounded">
                    <ShieldCheck className="w-6 h-6 text-[#0a1e27]" />
                  </div>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded uppercase tracking-tighter">Current Plan</span>
                </div>
                
                <div>
                  <h2 className="text-2xl font-black text-[#0a1e27] uppercase tracking-tighter leading-none">{currentPlan.name} Plan</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">{currentPlan.cycle}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-50">
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Monthly Cost</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.price}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Team Size</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.users}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Cloud Storage</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.storage}</span>
                   </div>
                </div>

                <button 
                  onClick={() => setIsManaging(true)}
                  className="w-full py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-md hover:bg-black transition-all uppercase tracking-widest flex items-center justify-center gap-2 mb-2"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  Manage Contract
                </button>
                <button className="w-full py-2.5 bg-[#f0f4f7] text-[#0a1e27] text-[11px] font-bold rounded border border-slate-200 hover:bg-slate-200 transition-all uppercase tracking-widest">
                  Manage Subscription
                </button>
             </div>
           </Card>

           <Dialog 
             isOpen={isManaging} 
             onClose={() => setIsManaging(false)} 
             title="Manage Professional Subscription"
           >
             <div className="space-y-6">
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded text-emerald-800 text-[11px] font-medium italic">
                  Professional tier allows self-service contract management. You can adjust your cycle or team size below.
                </div>

                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Team Size</label>
                        <input 
                          type="text" 
                          value={currentPlan.users}
                          onChange={(e) => setCurrentPlan({...currentPlan, users: e.target.value})}
                          className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-[#0a1e27] outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Storage</label>
                        <input 
                          type="text" 
                          value={currentPlan.storage}
                          onChange={(e) => setCurrentPlan({...currentPlan, storage: e.target.value})}
                          className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-[#0a1e27] outline-none"
                        />
                      </div>
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Billing Cycle</label>
                      <select 
                        value={currentPlan.cycle}
                        onChange={(e) => setCurrentPlan({...currentPlan, cycle: e.target.value})}
                        className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-[#0a1e27] outline-none bg-white"
                      >
                         <option>Monthly Cycle</option>
                         <option>Annual Cycle (15% Discount)</option>
                      </select>
                   </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-2">
                   <Button variant="primary" className="flex-1" onClick={() => setIsManaging(false)}>Save Changes</Button>
                   <Button variant="outline" className="flex-1" onClick={() => setIsManaging(false)}>Cancel</Button>
                </div>
             </div>
           </Dialog>

           <Card title="PAYMENT METHOD" className="bg-[#fbfcff]">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-7 bg-[#0a1e27] rounded flex items-center justify-center text-white text-[8px] font-black">VISA</div>
                 <div>
                    <div className="text-xs font-bold text-[#0a1e27]">Visa •••• 4242</div>
                    <div className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">Expires 12/28</div>
                 </div>
              </div>
           </Card>
        </div>

        {/* Right: Upgrade Options */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-orange-500 fill-orange-500" />
            <h2 className="text-sm font-bold text-[#0a1e27] uppercase tracking-widest">Upgrade to Enterprise</h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {upgradeOptions.map((opt) => (
              <div key={opt.type} className="contents">
                <Card className="relative overflow-hidden group">
                  <div className={`absolute top-0 right-0 p-8 pt-4 -mr-4 -mt-4 opacity-5 group-hover:opacity-10 transition-opacity`}>
                    <opt.icon className="w-24 h-24" />
                  </div>
                  
                  <div className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded bg-blue-50 flex items-center justify-center`}>
                        <opt.icon className={`w-5 h-5 text-blue-600`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0a1e27] text-sm uppercase tracking-wider">{opt.type}</h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-black text-[#0a1e27]">{opt.price}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{opt.period}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-3 mb-6 grid grid-cols-2 gap-y-1">
                      {opt.features.map(f => (
                        <div key={f} className="flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => selectPlan(opt.type)}
                      disabled={!!loading}
                      className={`w-full py-3 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-md hover:bg-black transition-all flex items-center justify-center gap-2 uppercase tracking-wider disabled:opacity-50`}
                    >
                      {loading === opt.type ? 'Contacting Manager...' : `Contact Sales for ${opt.type}`} 
                      {!loading && <ArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-50 rounded border border-slate-100 flex items-start gap-3">
             <HelpCircle className="w-4 h-4 text-slate-400 mt-0.5" />
             <p className="text-[11px] text-slate-500 font-medium leading-relaxed italic">
               Interested in volume discounts or multi-region deployments? Our Enterprise team can provide custom quotes tailored to your organization's specific high-bandwidth requirements.
             </p>
          </div>
        </div>
      </div>

      <Card title="BILLING HISTORY">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-slate-50 border-b border-slate-100 uppercase tracking-wider text-slate-400 font-bold">
              <tr>
                <th className="py-2.5 px-3">Invoice ID</th>
                <th className="py-2.5 px-3 uppercase text-[9px] tracking-tight">Date</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'INV-PRO-102', date: '2026-05-01', amount: '$49.00', status: 'Pending' },
                { id: 'INV-PRO-101', date: '2026-04-01', amount: '$49.00', status: 'Paid' },
                { id: 'INV-PRO-100', date: '2026-03-01', amount: '$49.00', status: 'Paid' },
              ].map(inv => (
                <tr key={inv.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-bold text-slate-700">{inv.id}</td>
                  <td className="py-3 px-3 font-medium text-slate-500">{inv.date}</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-700">{inv.amount}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-[2px] font-bold uppercase text-[9px] tracking-wider ${
                      inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right text-slate-400">
                    <Button variant="outline" className="!p-1 !h-auto">Download</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
