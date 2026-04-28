import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, Table, Button, Dialog, ProgressBar } from '../components/ui/EnterpriseComponents';
import { Building2, Search, Filter, ArrowRight, X, Plus, RotateCcw, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSystem } from '../hooks/useSystem';
import { systemService, PlanType } from '../services/system.service';

// Mock Available "Unassigned" Orgs (Mock)
const UNASSIGNED_ORGS = [
  { id: 'org_new_1', name: 'Nebula Stream' },
  { id: 'org_new_2', name: 'Titan Force' },
  { id: 'org_new_3', name: 'Quasar Dynamics' }
];

export default function OrganizationModule() {
  const { auditLogs, updateOrgPlan, refresh } = useSystem();
  const location = useLocation();
  
  // For this module, we need ALL organizations, not just one.
  const organizations = systemService.getOrganizations();
  const plans = systemService.getPlans();

  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState<string>('All');
  
  useEffect(() => {
    if (location.state?.planId) {
      setFilterPlan(location.state.planId);
    }
  }, [location.state]);
  
  // Assign Modal State
  const [newOrgId, setNewOrgId] = useState('');
  const [newPlanId, setNewPlanId] = useState<string>('plan_basic');

  // Detail View Helper
  const selectedOrg = useMemo(() => 
    organizations.find(o => o.id === selectedOrgId), 
  [organizations, selectedOrgId]);

  const filteredOrgs = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) || org.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = filterPlan === 'All' || org.planId === filterPlan;
    return matchesSearch && matchesPlan;
  });

  const handleAssignPlan = () => {
    const unassigned = UNASSIGNED_ORGS.find(o => o.id === newOrgId);
    if (!unassigned) return;

    systemService.createOrganization(unassigned.id, unassigned.name, newPlanId);

    setIsAssignModalOpen(false);
    setNewOrgId('');
  };

  const updateOverride = (featureKey: string, field: 'limit' | 'sizeLimit', value: number) => {
    if (!selectedOrgId) return;
    systemService.updateOrgOverride(selectedOrgId, featureKey, field, value);
  };

  if (!selectedOrgId) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary-brand">Organizations</h1>
            <p className="text-xs text-text-secondary italic">Manage organizations and plan assignments</p>
          </div>
          <Button variant="primary" onClick={() => setIsAssignModalOpen(true)}>
            <Plus className="w-3.5 h-3.5 inline mr-1" />
            Assign Organization
          </Button>
        </div>

        <Card className="p-3">
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search by Org Name or ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-border-brand rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary-brand"
              />
            </div>
            <div className="flex items-center gap-2 border border-border-brand rounded px-3 bg-page-bg/30">
              <Filter className="w-3.5 h-3.5 text-text-secondary" />
              <select 
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value)}
                className="text-xs bg-transparent outline-none h-full cursor-pointer font-medium"
              >
                <option value="All">All Plans</option>
                <option value="plan_basic">Basic</option>
                <option value="plan_pro">Pro</option>
                <option value="plan_enterprise">Enterprise</option>
              </select>
            </div>
          </div>

          <Table headers={['Organization Name', 'Plan ID', 'Status', 'Actions']}>
            {filteredOrgs.map((org) => (
              <tr key={org.id} className="group border-b border-slate-50 last:border-0 hover:bg-slate-50">
                <td className="font-bold text-text-primary py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-neutral-100 flex items-center justify-center text-text-secondary">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs">{org.name}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{org.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    org.planId === 'plan_enterprise' ? 'bg-purple-100 text-purple-700' : 
                    org.planId === 'plan_pro' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {org.planId.replace('plan_', '')}
                  </span>
                </td>
                <td>
                  <div className="flex items-center">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-[#E6F4EA] text-[#1E8E3E]`}>
                      ACTIVE
                    </span>
                  </div>
                </td>
                <td className="text-right">
                  <Button 
                    variant="outline"
                    onClick={() => setSelectedOrgId(org.id)}
                    className="h-8 px-3"
                  >
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </td>
              </tr>
            ))}
          </Table>
        </Card>

        {/* Assign Modal */}
        <Dialog 
          isOpen={isAssignModalOpen} 
          onClose={() => setIsAssignModalOpen(false)} 
          title="Assign Organization"
          footer={
            <div className="flex justify-end gap-2 p-4 border-t border-border-brand bg-page-bg/30">
              <Button variant="secondary" onClick={() => setIsAssignModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleAssignPlan} disabled={!newOrgId}>Assign Plan</Button>
            </div>
          }
        >
          <div className="p-6 space-y-6">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1.5 col-span-2">
                  <label className="label-muted">Select Target Organization</label>
                  <select 
                    value={newOrgId} 
                    onChange={(e) => setNewOrgId(e.target.value)}
                    className="w-full px-3 py-2 border border-border-brand rounded text-sm focus:ring-1 focus:ring-accent-brand outline-none bg-white cursor-pointer shadow-sm"
                  >
                    <option value="">Select from existing systems...</option>
                    {UNASSIGNED_ORGS.map(o => (
                      <option key={o.id} value={o.id}>{o.name}</option>
                    ))}
                  </select>
               </div>
               
               <div className="space-y-1.5 col-span-2">
                  <label className="label-muted">Select Subscription Plan</label>
                  <div className="grid grid-cols-3 gap-2">
                    {plans.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setNewPlanId(p.id)}
                        className={`flex flex-col items-center py-4 px-2 border rounded-md transition-all text-center group relative overflow-hidden ${
                          newPlanId === p.id ? 'border-accent-brand bg-orange-50 shadow-sm' : 'border-border-brand bg-white hover:bg-neutral-50'
                        }`}
                      >
                        {newPlanId === p.id && (
                          <div className="absolute top-0 right-0 p-1">
                            <CheckCircle2 className="w-3 h-3 text-accent-brand" />
                          </div>
                        )}
                        <div className={`text-[10px] font-bold uppercase tracking-widest ${newPlanId === p.id ? 'text-orange-600' : 'text-text-secondary'}`}>{p.name}</div>
                      </button>
                    ))}
                  </div>
               </div>
             </div>

             <div className="bg-blue-50 border border-blue-100 p-3 rounded flex gap-3">
               <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
               <div className="space-y-1">
                 <p className="text-[10px] text-blue-800 font-bold uppercase tracking-tight">Inheritance Rule</p>
                 <p className="text-[10px] text-blue-700 leading-normal">
                   The organization will inherit all feature limits and policies defined in the selected plan.
                 </p>
               </div>
             </div>
          </div>
        </Dialog>
      </div>
    );
  }

  const effectiveFeatures = systemService.getEffectiveFeatures(selectedOrg.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSelectedOrgId(null)}
          className="p-1.5 hover:bg-neutral-100 rounded transition-colors"
        >
          <X className="w-5 h-5 text-text-secondary" />
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-text-primary leading-none">{selectedOrg.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] text-text-secondary font-medium">Org ID: {selectedOrg.id}</span>
            <div className="w-1 h-1 bg-neutral-300 rounded-full" />
            <select 
              value={selectedOrg.planId}
              onChange={(e) => updateOrgPlan(selectedOrg.id, e.target.value)}
              className="text-[10px] uppercase font-bold tracking-wider text-slate-600 bg-slate-50 border-none px-1 rounded cursor-pointer outline-none"
            >
              {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card title="ORGANIZATION PROFILE">
             <div className="space-y-4">
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Context</label>
                   <div className="text-sm font-medium text-slate-700">{selectedOrg.id === 'org_ent' ? 'Enterprise Solution' : 'Agile Business'}</div>
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contact Administration</label>
                   <div className="text-sm font-medium text-slate-700">{selectedOrg.email}</div>
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Registered Industry</label>
                   <div className="text-sm font-medium text-slate-700">Technology & Services</div>
                </div>
                <div className="flex flex-col gap-1">
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Geographical Region</label>
                   <div className="text-sm font-medium text-slate-700">North America (Primary)</div>
                </div>
                <div className="pt-2 border-t border-slate-50 italic text-[10px] text-slate-400">
                  Created on April 12, 2026. Managed via Super Admin.
                </div>
             </div>
          </Card>
          
          <Card title="SECURITY COMPLIANCE">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">SSO Enforcement</span>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">ENABLED</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Audit Log Retention</span>
                <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">90 DAYS</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">2FA Policy</span>
                <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">MANDATORY</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card 
            title="FEATURE USAGE CONTROL"
            headerAction={
              <button 
                onClick={() => {
                  selectedOrg.overrides = {};
                  refresh();
                }}
                className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-orange-600 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> RESET OVERRIDES
              </button>
            }
          >
              <Table 
                headers={['FEATURE', 'LIMIT', 'OVERRIDE VALUE', 'EFFECTIVE']}
              >
              {effectiveFeatures.map((feat) => {
                const override = selectedOrg.overrides[feat.key];
                const hasOverride = override && override.limit !== undefined;
                const effectiveLimit = hasOverride ? override!.limit : feat.limit;

                return (
                  <tr key={feat.key} className="hover:bg-neutral-50/50 transition-colors border-b border-slate-50 last:border-none">
                    <td className="py-4 px-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-[#333] leading-tight">{feat.name}</span>
                        <span className="text-[10px] text-slate-400 italic">System Feature</span>
                      </div>
                    </td>
                    <td className="py-4 text-xs font-medium text-slate-400">
                      {feat.limit} {feat.unit}
                    </td>
                    <td className="py-4">
                       <input 
                         type="number" 
                         placeholder="Limit"
                         value={override?.limit ?? ''}
                         onChange={(e) => updateOverride(feat.key, 'limit', parseInt(e.target.value) || 0)}
                         className="w-32 p-2 text-[11px] border border-slate-200 rounded focus:border-orange-400 focus:ring-0 outline-none transition-all"
                       />
                    </td>
                    <td className="py-4">
                      <div className={`text-[12px] font-bold ${hasOverride ? 'text-[#fa7d1e]' : 'text-slate-700'}`}>
                         {effectiveLimit} {feat.unit}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </Table>
            <div className="p-4 border-t border-slate-100 bg-[#fbfcff]/50 flex justify-between items-center mt-2">
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                   <Info className="w-3 h-3 text-blue-600" />
                </div>
                <span>Effective values are automatically pushed to organization runtime.</span>
              </div>
              <Button 
                onClick={() => refresh()}
                className="px-8"
              >
                Apply System Updates
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
