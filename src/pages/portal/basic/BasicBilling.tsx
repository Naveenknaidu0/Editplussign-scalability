import React, { useState } from 'react';
import { Card, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { Check, ArrowRight, Wallet, CreditCard, ShieldCheck, Zap, Layers, Settings2 } from 'lucide-react';

export default function BasicBilling() {
  const [loading, setLoading] = useState<string | null>(null);
  const [isManaging, setIsManaging] = useState(false);
  const [currentPlan, setCurrentPlan] = useState({
    name: 'BASIC',
    price: '$0',
    cycle: 'Lifetime Free',
    users: '5 Users',
    storage: '100 MB',
    status: 'ACTIVE'
  });

  const selectPlan = (planType: string) => {
    setLoading(planType);
    setTimeout(() => {
      alert(`${planType} Upgrade Initialized. Redirecting to payment gateway...`);
      setLoading(null);
    }, 1500);
  };

  const upgradeOptions = [
    {
      type: 'PRO',
      price: '$49',
      period: '/mo',
      icon: Zap,
      color: 'orange',
      features: [
        'Upto 25 Users',
        'Advanced Feature Limits',
        'OCR, Redaction Unlocked',
        'File size up to 4 GB',
        'FUP Policy (Soft Block)',
        'Priority Email Support'
      ]
    },
    {
      type: 'ENTERPRISE',
      price: 'Custom',
      period: '',
      icon: Layers,
      color: 'blue',
      features: [
        '30+ Users',
        'Unlimited Documents',
        'Dedicated Manager',
        'File size up to 6 GB',
        'Soft Policy (Overage Allowed)',
        'SLA & 24/7 Support'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Billing & Subscription</h1>
        <p className="text-xs text-slate-500 italic">Manage your plan and explore premium capabilities</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Current Plan Card */}
        <Card title="CURRENT SUBSCRIPTION" className="lg:col-span-1 border-l-4 border-[#0a1e27]">
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-lg">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Active Plan</span>
               <div className="text-3xl font-black text-[#0a1e27]">{currentPlan.name}</div>
               <span className="text-[10px] font-bold text-[#1E8E3E] bg-[#E6F4EA] px-2 py-0.5 rounded mt-2 uppercase tracking-wider">{currentPlan.status}</span>
            </div>

            <div className="space-y-4 px-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Price</span>
                <span className="font-bold text-[#0a1e27]">{currentPlan.price}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Cycle</span>
                <span className="font-bold text-[#0a1e27]">{currentPlan.cycle}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">User Limit</span>
                <span className="font-bold text-[#0a1e27]">{currentPlan.users}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Storage Capacity</span>
                <span className="font-bold text-[#0a1e27]">{currentPlan.storage}</span>
              </div>
            </div>

            <div className="pt-2">
               <button 
                onClick={() => setIsManaging(true)}
                className="w-full py-2 mb-2 bg-[#0a1e27] text-white text-[10px] font-bold rounded uppercase tracking-wider hover:bg-black transition-colors flex items-center justify-center gap-2"
               >
                 <Settings2 className="w-3.5 h-3.5" />
                 Manage Contract
               </button>
               <button className="w-full py-2 border border-slate-200 text-slate-500 text-[10px] font-bold rounded uppercase tracking-wider hover:bg-slate-50 transition-colors">
                 Download Last Invoice
               </button>
            </div>
          </div>
        </Card>

        <Dialog 
          isOpen={isManaging} 
          onClose={() => setIsManaging(false)} 
          title="Manage Basic Subscription"
        >
          <div className="space-y-6">
             <div className="p-4 bg-blue-50 border border-blue-100 rounded text-blue-800 text-[11px] font-medium italic">
                Basic accounts have standard terms. You can customize your organization name or contact details below.
             </div>

             <div className="space-y-4">
                <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Organization Name</label>
                   <input 
                     type="text" 
                     defaultValue="Basic User Corp"
                     className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-[#0a1e27] outline-none"
                   />
                </div>
                <div className="space-y-1.5">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Billing Email</label>
                   <input 
                     type="email" 
                     defaultValue="billing@basiccorp.com"
                     className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-[#0a1e27] outline-none"
                   />
                </div>
             </div>

             <div className="pt-4 border-t border-slate-100 flex gap-2">
                <Button variant="primary" className="flex-1" onClick={() => setIsManaging(false)}>Update Settings</Button>
                <Button variant="outline" className="flex-1" onClick={() => setIsManaging(false)}>Close</Button>
             </div>
          </div>
        </Dialog>

        {/* Upgrade Options */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center gap-2 mb-2">
             <ShieldCheck className="w-5 h-5 text-emerald-500" />
             <span className="text-xs font-bold text-[#0a1e27] uppercase tracking-widest">Recommended Upgrades</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upgradeOptions.map((opt) => (
              <div key={opt.type} className="contents">
                <Card className="relative overflow-hidden group">
                  <div className={`absolute top-0 right-0 p-8 pt-4 -mr-4 -mt-4 opacity-5 group-hover:opacity-10 transition-opacity`}>
                    <opt.icon className="w-24 h-24" />
                  </div>
                  
                  <div className="flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded bg-${opt.color}-50 flex items-center justify-center`}>
                        <opt.icon className={`w-5 h-5 text-${opt.color}-600`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0a1e27] text-sm uppercase tracking-wider">{opt.type}</h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-black text-[#0a1e27]">{opt.price}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{opt.period}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-3 mb-6">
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
                      {loading === opt.type ? 'Processing...' : `Upgrade to ${opt.type}`} 
                      {!loading && <ArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <Card className="bg-[#fbfcff] border-blue-50 mt-4">
            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0a1e27]">Looking for custom terms?</h4>
                  <p className="text-[10px] text-slate-500 font-medium italic">Contact our sales team for personalized pricing models and volume discounts.</p>
                </div>
              </div>
              <Button variant="secondary" className="!text-[10px] !py-1.5 uppercase font-bold tracking-widest">Talk to Sales</Button>
            </div>
          </Card>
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
                { id: 'INV-BAS-101', date: '2026-04-01', amount: '$0.00', status: 'Paid' },
                { id: 'INV-BAS-100', date: '2026-03-01', amount: '$0.00', status: 'Paid' },
              ].map(inv => (
                <tr key={inv.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-bold text-slate-700">{inv.id}</td>
                  <td className="py-3 px-3 font-medium text-slate-500">{inv.date}</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-700">{inv.amount}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded-[2px] font-bold uppercase text-[9px] tracking-wider bg-emerald-50 text-emerald-600">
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
