import React, { useState } from 'react';
import { Card, Table, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { CreditCard, ShieldCheck, Building, HelpCircle, FileText, Download, ArrowRight, Settings2 } from 'lucide-react';

export default function EnterpriseBilling() {
  const [isEditing, setIsEditing] = useState(false);
  const [currentPlan, setCurrentPlan] = useState({
    name: 'Enterprise',
    cost: 'Negotiated Rate',
    cycle: 'Annual Billing',
    users: '100 ( Negotiable )',
    storage: 'Negotatied',
    status: 'ACTIVE'
  });

  const overageStats = [
    { feature: 'Merge PDF', limit: 1000, used: 1400, overage: 400, rate: '$0.05/doc' },
    { feature: 'Split PDF', limit: 500, used: 850, overage: 350, rate: '$0.02/doc' },
    { feature: 'OCR PDF Processing', limit: 100, used: 120, overage: 20, rate: '$0.10/doc' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Billing & Contract</h1>
        <p className="text-xs text-slate-500 italic">Financial overview and overage consumption tracking</p>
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
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded uppercase tracking-tighter">Enterprise Tier</span>
                </div>
                
                <div>
                  <h2 className="text-2xl font-black text-[#0a1e27] uppercase tracking-tighter leading-none">{currentPlan.name} Plan</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">{currentPlan.cycle}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-50">
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Agreement Type</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.cost}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Seat Allotment</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.users}</span>
                   </div>
                   <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">Node Storage</span>
                      <span className="font-bold text-[#0a1e27]">{currentPlan.storage}</span>
                   </div>
                </div>

                <div className="pt-2">
                   <button 
                     onClick={() => setIsEditing(true)}
                     className="w-full py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded hover:bg-black transition-all uppercase tracking-widest shadow-md flex items-center justify-center gap-2"
                   >
                     <Settings2 className="w-3.5 h-3.5" />
                     Manage Contract
                   </button>
                </div>
             </div>
           </Card>

           <Dialog 
             isOpen={isEditing} 
             onClose={() => setIsEditing(false)} 
             title="Manage Enterprise Contract"
           >
             <div className="space-y-6">
                <div className="p-4 bg-amber-50 border border-amber-100 rounded text-amber-800 text-[11px] font-medium italic">
                  Changes to contract parameters may require legal addendum updates. Please consult with your account manager after saving.
                </div>

                <div className="grid grid-cols-1 gap-4">
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Plan Name</label>
                      <input 
                        type="text" 
                        value={currentPlan.name}
                        onChange={(e) => setCurrentPlan({...currentPlan, name: e.target.value})}
                        className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#0a1e27]"
                      />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Agreement Rate</label>
                      <input 
                        type="text" 
                        value={currentPlan.cost}
                        onChange={(e) => setCurrentPlan({...currentPlan, cost: e.target.value})}
                        className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#0a1e27]"
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seat Allotment</label>
                        <input 
                          type="text" 
                          value={currentPlan.users}
                          onChange={(e) => setCurrentPlan({...currentPlan, users: e.target.value})}
                          className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#0a1e27]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Node Storage</label>
                        <input 
                          type="text" 
                          value={currentPlan.storage}
                          onChange={(e) => setCurrentPlan({...currentPlan, storage: e.target.value})}
                          className="w-full px-4 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#0a1e27]"
                        />
                      </div>
                   </div>
                </div>

                <div className="pt-4 flex gap-2">
                   <Button variant="primary" className="flex-1" onClick={() => setIsEditing(false)}>Save Changes</Button>
                   <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>Cancel</Button>
                </div>
             </div>
           </Dialog>

           <Card title="QUICK ACTIONS" className="bg-slate-50/50">
              <div className="space-y-2">
                 <button className="w-full flex items-center justify-between p-3 bg-white border border-slate-100 rounded hover:border-[#0a1e27] transition-all group">
                    <div className="flex items-center gap-3">
                       <FileText className="w-4 h-4 text-slate-400 group-hover:text-[#0a1e27]" />
                       <span className="text-xs font-bold text-slate-700">Contract PDF</span>
                    </div>
                    <Download className="w-3 h-3 text-slate-300" />
                 </button>
                 <button className="w-full flex items-center justify-between p-3 bg-white border border-slate-100 rounded hover:border-[#0a1e27] transition-all group">
                    <div className="flex items-center gap-3">
                       <CreditCard className="w-4 h-4 text-slate-400 group-hover:text-[#0a1e27]" />
                       <span className="text-xs font-bold text-slate-700">Payment Methods</span>
                    </div>
                    <ArrowRight className="w-3 h-3 text-slate-300" />
                 </button>
              </div>
           </Card>
        </div>

        {/* Right: Overage Info */}
        <div className="lg:col-span-2 space-y-6">
           <Card title="OVERAGE BILLING TRACKER">
              <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-4">
                 <Building className="w-6 h-6 text-blue-600" />
                 <div>
                    <h4 className="text-xs font-black text-blue-700 uppercase">Proactive Billing Notice</h4>
                    <p className="text-[11px] text-blue-800 font-medium">Usage beyond limit will be billed in the next cycle based on your negotiated unit rates.</p>
                 </div>
              </div>

              <Table headers={['Feature', 'Limit', 'Used', 'Overage', 'Unit Rate']}>
                 {overageStats.map((item) => (
                    <tr key={item.feature} className="hover:bg-slate-50">
                       <td className="font-bold text-slate-700">{item.feature}</td>
                       <td className="text-slate-400">{item.limit}</td>
                       <td className="font-bold text-[#0a1e27]">{item.used}</td>
                       <td className="text-blue-600 font-black">+{item.overage}</td>
                       <td className="text-slate-500 text-[10px] uppercase font-bold">{item.rate}</td>
                    </tr>
                 ))}
              </Table>

              <div className="mt-8 pt-6 border-t border-slate-100 bg-[#fbfcff] -mx-4 -mb-4 p-4">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <HelpCircle className="w-4 h-4 text-slate-400" />
                       <span className="text-[11px] text-slate-500 font-medium italic">Estimates are based on real-time consumption and may vary slightly on final invoice.</span>
                    </div>
                    <button className="text-xs font-bold text-[#0a1e27] hover:underline uppercase tracking-widest">Download Estimate (XLS)</button>
                 </div>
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
                <th className="py-2.5 px-3">Description</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'INV-ENT-4052', date: '2026-05-01', desc: 'Annual Platform Fee + Overage', amount: '$12,450.00', status: 'Pending' },
                { id: 'INV-ENT-3021', date: '2025-05-01', desc: 'Annual Platform Fee', amount: '$10,000.00', status: 'Paid' },
              ].map(inv => (
                <tr key={inv.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50/50">
                  <td className="py-3 px-3 font-bold text-slate-700">{inv.id}</td>
                  <td className="py-3 px-3 font-medium text-slate-500">{inv.date}</td>
                  <td className="py-4 px-3 text-slate-500 italic max-w-xs">{inv.desc}</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-700">{inv.amount}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-[2px] font-bold uppercase text-[9px] tracking-wider ${
                      inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right text-slate-400">
                    <button className="px-2 py-1 border border-slate-200 rounded text-[9px] font-bold uppercase hover:bg-slate-50 transition-all">Report</button>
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
