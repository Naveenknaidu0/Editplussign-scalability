import React, { useState, useMemo } from 'react';
import { Card, Table, Button, Dialog } from '../components/ui/EnterpriseComponents';
import { 
  DollarSign, 
  Users, 
  CreditCard, 
  AlertTriangle, 
  ChevronRight, 
  Download, 
  ExternalLink,
  CheckCircle2,
  Calendar,
  Shield,
  Zap,
  Info
} from 'lucide-react';
import { systemService, PlanType, Organization } from '../services/system.service';

type BillingStatus = 'Good Standing' | 'Pending' | 'Overdue';
type BillingCycle = 'Monthly' | 'Yearly';

interface BillingOrganization extends Organization {
  cycle: BillingCycle;
  baseAmount: number;
  overageAmount: number;
  totalAmount: number;
  status: BillingStatus;
  nextBilling: string;
  invoices: Invoice[];
}

interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed';
}

export default function BillingModule() {
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  
  const organizations = systemService.getOrganizations();
  const plans = systemService.getPlans();

  const billingData: BillingOrganization[] = useMemo(() => {
    return organizations.map(org => {
      const plan = plans.find(p => p.id === org.planId);
      const billingRecord = systemService.getBilling(org.id);
      
      let baseAmount = 0;
      let cycle: BillingCycle = 'Monthly';
      let status: BillingStatus = 'Good Standing';
      
      if (org.planId === 'plan_basic') baseAmount = 0;
      else if (org.planId === 'plan_pro') baseAmount = 1200;
      else if (org.planId === 'plan_enterprise') {
        baseAmount = 24000;
        cycle = 'Yearly';
      }

      // Add dummy status variety
      if (org.id === 'org_pro') status = 'Pending';
      if (org.id === 'org_basic' && Math.random() > 0.8) status = 'Overdue';

      const overage = billingRecord?.overageAmount || 0;

      // Mock invoices
      const invoices: Invoice[] = [
        { 
          id: `INV-${org.id.split('_').pop()?.toUpperCase()}-101`, 
          date: '2026-04-01', 
          amount: baseAmount + overage, 
          status: status === 'Good Standing' ? 'Paid' : 'Pending' 
        },
        { 
          id: `INV-${org.id.split('_').pop()?.toUpperCase()}-100`, 
          date: '2026-03-01', 
          amount: baseAmount, 
          status: 'Paid' 
        },
      ];

      return {
        ...org,
        cycle,
        baseAmount,
        overageAmount: overage,
        totalAmount: baseAmount + overage,
        status,
        nextBilling: cycle === 'Monthly' ? '2026-05-01' : '2027-01-15',
        invoices
      };
    });
  }, [organizations, plans]);

  const selectedOrg = billingData.find(org => org.id === selectedOrgId);

  const stats = useMemo(() => {
    const totalRevUSD = billingData.reduce((acc, curr) => acc + curr.totalAmount, 0);
    const totalBaseRevUSD = billingData.reduce((acc, curr) => acc + curr.baseAmount, 0);
    const totalOverageRevUSD = billingData.reduce((acc, curr) => acc + curr.overageAmount, 0);
    
    const pendingRev = billingData.filter(o => o.status === 'Pending').reduce((acc, curr) => acc + curr.totalAmount, 0);
    const overdueCount = billingData.filter(o => o.status === 'Overdue').length;
    const activeSubs = billingData.filter(o => o.planId !== 'plan_basic').length;

    // Currency values (Mock conversion)
    const totalRevINR = totalRevUSD * 83.5;
    const totalRevEUR = totalRevUSD * 0.93;

    return [
      { 
        label: 'Total Revenue', 
        value: `$${(totalRevUSD / 1000).toFixed(1)}k`, 
        detail: `₹${(totalRevINR / 1000).toFixed(1)}k / €${(totalRevEUR / 1000).toFixed(1)}k`,
        math: {
          calculation: `$${totalBaseRevUSD.toLocaleString()} (Base) + $${totalOverageRevUSD.toLocaleString()} (Overage)`,
          conversions: [
            { currency: 'USD', value: `$${totalRevUSD.toLocaleString()}`, rate: '1.0' },
            { currency: 'INR', value: `₹${totalRevINR.toLocaleString()}`, rate: '83.5' },
            { currency: 'EUR', value: `€${totalRevEUR.toLocaleString()}`, rate: '0.93' }
          ]
        },
        breakdown: [
          { label: 'Base Subscriptions', value: `$${(totalBaseRevUSD / 1000).toFixed(1)}k` },
          { label: 'Overage Revenue', value: `$${(totalOverageRevUSD / 1000).toFixed(1)}k` }
        ],
        icon: DollarSign, 
        color: 'text-green-600', 
        bg: 'bg-green-50' 
      },
      { label: 'Active Paid Subs', value: activeSubs.toString(), icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Pending Payments', value: `$${pendingRev.toLocaleString()}`, icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50' },
      { label: 'Overdue Accounts', value: overdueCount.toString(), icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
    ];
  }, [billingData]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#0d1b2a] leading-none mb-1">Billing Management</h1>
        <p className="text-xs text-slate-500 italic">Track revenue, invoices, and payment status</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={stat.label} className={`p-4 bg-white ring-1 ring-black/5 shadow-sm border-none flex flex-col ${idx === 0 ? 'lg:col-span-1' : ''}`}>
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                <div className="text-2xl font-bold text-slate-800 tracking-tight">{stat.value}</div>
                {stat.math && (
                   <div className="mt-1 space-y-1">
                      <div className="text-[9px] font-medium text-slate-500 italic">{stat.math.calculation}</div>
                      <div className="flex gap-2 text-[9px] font-bold text-emerald-600">
                         {stat.math.conversions.map(c => (
                           <span key={c.currency} className="bg-emerald-50 px-1 rounded border border-emerald-100">{c.value}</span>
                         ))}
                      </div>
                   </div>
                )}
              </div>
            </div>
            {stat.breakdown && (
              <div className="mt-3 pt-3 border-t border-slate-50 space-y-1">
                {stat.breakdown.map(b => (
                  <div key={b.label} className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-400 font-medium">{b.label}</span>
                    <span className="text-slate-700 font-bold">{b.value}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Organization Billing Table */}
      <Card title="Organization Billing" className="ring-1 ring-black/5 shadow-sm bg-white border-none">
        <Table headers={['Organization↑↓', 'Plan↑↓', 'Billing Frequency', 'Cycle Health', 'Total Amount↑↓', 'Action']}>
          {billingData.map((org) => (
            <tr key={org.id} className="hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none">
              <td className="py-4 px-4 font-bold text-slate-700">
                <div className="flex flex-col">
                  <span>{org.name}</span>
                  <span className="text-[10px] text-slate-400 font-normal italic">ID: {org.id}</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  org.planId === 'plan_enterprise' ? 'bg-[#F3E8FF] text-[#7E22CE]' :
                  org.planId === 'plan_pro' ? 'bg-[#DBEAFE] text-[#1D4ED8]' : 'bg-[#F3F4F6] text-[#374151]'
                }`}>
                  {org.planId.replace('plan_', '')}
                </span>
              </td>
              <td className="py-4 px-4 text-xs font-medium text-slate-500">{org.cycle}</td>
              <td className="py-4 px-4">
                <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                  org.status === 'Good Standing' ? 'bg-[#E6F4EA] text-[#1E8E3E]' :
                  org.status === 'Pending' ? 'bg-[#FFF7ED] text-[#EA580C]' : 'bg-[#FCE8E8] text-[#D93025]'
                }`}>
                  {org.status}
                </span>
              </td>
              <td className="py-4 px-4 text-sm font-bold text-slate-800">
                ${org.totalAmount.toLocaleString()}
                {org.overageAmount > 0 && <span className="text-[9px] text-[#D93025] ml-1">incl. overage</span>}
              </td>
              <td className="py-4 px-4 text-right">
                <button 
                  onClick={() => setSelectedOrgId(org.id)}
                  className="p-1 px-4 text-[11px] font-bold text-[#0a1e27] bg-[#f0f4f7] hover:bg-[#e1e8ed] rounded transition-colors inline-flex items-center gap-1 border border-[#d1dce5]"
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </Table>
        <div className="p-4 flex items-center justify-between border-t border-slate-100 bg-[#F9FAFB]">
           <button className="text-[11px] text-accent-brand font-bold hover:underline">Download Master Revenue Sheet</button>
           <div className="text-[11px] text-slate-500 font-medium">Displaying records 1 to {billingData.length} of {billingData.length}</div>
        </div>
      </Card>

      {/* Details Modal */}
      <Dialog 
        isOpen={!!selectedOrgId} 
        onClose={() => setSelectedOrgId(null)} 
        title="Billing Details"
      >
        {selectedOrg && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
               <div>
                  <h3 className="text-base font-bold text-slate-800">{selectedOrg.name}</h3>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{selectedOrg.planId.replace('plan_', '')} Subscription</div>
               </div>
               <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                  selectedOrg.status === 'Good Standing' ? 'bg-[#E6F4EA] text-[#1E8E3E]' :
                  selectedOrg.status === 'Pending' ? 'bg-[#FFF7ED] text-[#EA580C]' : 'bg-[#FCE8E8] text-[#D93025]'
                }`}>
                  {selectedOrg.status}
                </span>
            </div>

            {/* Plan Info Bar */}
            <div className="bg-slate-50 border border-slate-100 rounded p-4 grid grid-cols-2 gap-y-6">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Billing Frequency</div>
                <div className="text-sm font-bold text-slate-800">{selectedOrg.cycle}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Next Billing Date</div>
                <div className="text-sm font-bold text-slate-800">{selectedOrg.nextBilling}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Plan Policy</div>
                <div className="text-sm font-bold text-slate-800 uppercase italic underline decoration-slate-200 underline-offset-4 tracking-tight">
                  {selectedOrg.planId === 'plan_basic' ? 'Hard Block' : selectedOrg.planId === 'plan_pro' ? 'Fair Usage (FUP)' : 'Soft Enforced'}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Billing Method</div>
                <div className="text-sm font-bold text-slate-800">Direct Invoicing</div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest border-b border-slate-100 pb-1 flex justify-between">
                Current Cycle Cost Breakdown <span className="text-[9px] text-slate-400 font-normal italic">Cycle: April 2026</span>
              </h4>
              <div className="space-y-3 px-1">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-slate-500">Base Subscription ({selectedOrg.planId.replace('plan_', '').toUpperCase()})</span>
                  <span className="text-slate-800 font-bold">${selectedOrg.baseAmount.toLocaleString()}</span>
                </div>
                
                {selectedOrg.overageAmount > 0 && (
                  <div className="bg-slate-50/50 rounded border border-slate-100 p-3 space-y-2">
                    <div className="text-[10px] font-bold text-[#D93025] uppercase tracking-wider mb-2">Usage Overage Details</div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-slate-600">
                        <span>OCR PDF Processing (52 extra tasks @ $0.50)</span>
                        <span className="font-bold">$26.00</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-600">
                        <span>High-Res Storage (450 MB extra @ $0.05)</span>
                        <span className="font-bold">$22.50</span>
                      </div>
                      <div className="pt-1.5 border-t border-slate-200 flex justify-between text-[11px] font-bold text-[#D93025]">
                        <span>Total Overage Fee</span>
                        <span>$48.50</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex justify-between text-base font-bold text-slate-800">
                  <span>Grand Total (USD)</span>
                  <span>${selectedOrg.totalAmount.toLocaleString()}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="bg-emerald-50/30 p-2 rounded border border-emerald-100/50">
                    <div className="text-[9px] text-emerald-600 font-bold uppercase">INR Equivalent</div>
                    <div className="text-sm font-bold text-slate-700">₹{(selectedOrg.totalAmount * 83.5).toLocaleString()}</div>
                  </div>
                  <div className="bg-blue-50/30 p-2 rounded border border-blue-100/50">
                    <div className="text-[9px] text-blue-600 font-bold uppercase">EUR Equivalent</div>
                    <div className="text-sm font-bold text-slate-700">€{(selectedOrg.totalAmount * 0.93).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoices */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">Historical Invoices</h4>
              <div className="border border-slate-100 rounded overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-50 border-b border-slate-100 uppercase tracking-wider text-slate-400 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Invoice ID</th>
                      <th className="py-2.5 px-3 uppercase text-[9px] tracking-tight">Post Date</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                      <th className="py-2.5 px-3 text-center">Status</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrg.invoices.map(inv => (
                      <tr key={inv.id} className="border-b border-slate-50 last:border-none hover:bg-slate-50/50">
                        <td className="py-3 px-3 font-bold text-slate-700">{inv.id}</td>
                        <td className="py-3 px-3 font-medium text-slate-500">{inv.date}</td>
                        <td className="py-3 px-3 text-right font-bold text-slate-700">${inv.amount.toLocaleString()}</td>
                        <td className="py-3 px-3 text-center">
                          <span className={`px-2 py-0.5 rounded-[2px] font-bold uppercase text-[9px] tracking-wider ${
                            inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' :
                            inv.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button className="p-1 hover:bg-slate-100 rounded text-slate-400 transition-colors">
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Upgrade Options for Basic/Pro */}
            {selectedOrg.planId !== 'plan_enterprise' && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                 <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">Available Upgrade Paths</h4>
                 <div className="grid grid-cols-2 gap-4">
                   {selectedOrg.planId === 'plan_basic' && (
                     <div className="border border-blue-100 bg-blue-50/30 p-4 rounded-lg flex flex-col justify-between hover:border-blue-300 transition-all cursor-pointer">
                        <div className="space-y-3">
                           <div className="flex justify-between items-start">
                              <span className="text-xs font-bold text-blue-800">PROFESSIONAL</span>
                              <div className="px-1.5 py-0.5 bg-blue-600 text-white text-[8px] font-bold rounded uppercase tracking-tighter">Recommended</div>
                           </div>
                           <ul className="space-y-1.5">
                              <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Upto 25 Team Slots</li>
                              <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><Zap className="w-3.5 h-3.5 text-orange-500" /> Advanced OCR & Redact</li>
                              <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> FUP Policy Enforcement</li>
                           </ul>
                           <div className="text-xl font-bold text-slate-800">$1,200<span className="text-xs font-normal text-slate-400">/mo</span></div>
                        </div>
                        <Button variant="primary" className="!w-full !mt-6 !py-2 uppercase tracking-widest text-[10px] !bg-blue-600 !border-blue-600">Upgrade to Pro</Button>
                     </div>
                   )}
                   <div className="border border-purple-100 bg-purple-50/30 p-4 rounded-lg flex flex-col justify-between hover:border-purple-300 transition-all cursor-pointer">
                      <div className="space-y-3">
                         <span className="text-xs font-bold text-purple-800">GLOBAL ENTERPRISE</span>
                         <ul className="space-y-1.5">
                            <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><Shield className="w-3.5 h-3.5 text-blue-500" /> Enterprise SSO & SCIM</li>
                            <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 100+ Multi-Org Slots</li>
                            <li className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Soft Billing Policy</li>
                         </ul>
                         <div className="text-xl font-bold text-slate-800 mt-2">Custom <span className="text-[10px] font-normal text-purple-400">Negotiated Rate</span></div>
                      </div>
                      <Button variant="primary" className="!w-full !mt-6 !py-2 uppercase tracking-widest text-[10px] !bg-purple-600 !border-purple-600">Contact Sales</Button>
                   </div>
                 </div>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </div>
  );
}

