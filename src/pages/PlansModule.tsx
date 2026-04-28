import React, { useState, useMemo } from 'react';
import { Card, Table, Button, Dialog, FilterBar } from '../components/ui/EnterpriseComponents';
import { Plus, ToggleLeft, ToggleRight, AlertCircle, Info, Trash2 } from 'lucide-react';
import { useSystem } from '../hooks/useSystem';
import { systemService, PolicyType, Plan } from '../services/system.service';

export default function PlansModule() {
  const { plans } = useSystem();
  const [activePlanId, setActivePlanId] = useState<string>('plan_basic');
  const [searchTerm, setSearchTerm] = useState('');

  const [isCreatePlanModalOpen, setIsCreatePlanModalOpen] = useState(false);
  const [newPlanInfo, setNewPlanInfo] = useState({ name: '', baseTemplateId: 'plan_basic' });

  const currentPlan = useMemo(() => 
    plans.find(p => p.id === activePlanId) || plans[0], 
  [plans, activePlanId]);

  const handleCreatePlan = () => {
    if (!newPlanInfo.name) return;
    const basePlan = plans.find(p => p.id === newPlanInfo.baseTemplateId) || plans[0];
    const newId = `plan_${newPlanInfo.name.toLowerCase().replace(/\s+/g, '_')}`;
    
    systemService.addPlan({
      id: newId,
      name: newPlanInfo.name,
      policy: basePlan.policy,
      price: basePlan.price,
      currency: basePlan.currency,
      maxUsers: basePlan.maxUsers,
      features: basePlan.features.map(f => ({ ...f }))
    });

    setActivePlanId(newId);
    setIsCreatePlanModalOpen(false);
    setNewPlanInfo({ name: '', baseTemplateId: 'plan_basic' });
  };

  const handleDeletePlan = (id: string) => {
    if (['plan_basic', 'plan_pro', 'plan_enterprise'].includes(id)) {
      alert("System default plans cannot be deleted.");
      return;
    }
    systemService.deletePlan(id);
    setActivePlanId('plan_basic');
  };

  const updatePlanConfig = (field: keyof Plan, value: any) => {
    systemService.updatePlanProperty(activePlanId, field, value);
  };

  const updateFeatureConfig = (featureKey: string, field: string, value: any) => {
    systemService.updatePlanFeatureProperty(activePlanId, featureKey, field as any, value);
  };

  const getPolicyInfo = (policy: PolicyType) => {
    switch (policy) {
      case PolicyType.HARD: return "Execution will be blocked after limit is reached";
      case PolicyType.FUP: return "Warning at threshold (80%), block at 100%";
      case PolicyType.SOFT: return "Usage beyond limit allowed and will be billed";
    }
  };

  const featuresMaster = systemService.getFeatures();
  
  const filteredFeatures = useMemo(() => {
    return featuresMaster.filter(f => 
      f.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [featuresMaster, searchTerm]);

  if (!currentPlan) return null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-xl font-bold text-primary-brand tracking-tight uppercase">Master Plan Engine</h1>
          <p className="text-xs text-text-secondary mt-1">Configure global plan templates, feature availability, and overage pricing patterns.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsCreatePlanModalOpen(true)}>
            <Plus className="w-3.5 h-3.5 inline mr-1" />
            Create Custom Plan
          </Button>
        </div>
      </div>

      <div className="flex gap-1 border-b border-slate-100 pb-2 overflow-x-auto no-scrollbar">
        {plans.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePlanId(p.id)}
            className={`px-6 py-2 text-[10px] font-bold uppercase tracking-wider rounded transition-all whitespace-nowrap ${
              activePlanId === p.id ? 'bg-primary-brand text-white shadow-md' : 'text-slate-500 hover:text-primary-brand hover:bg-slate-50'
            }`}
          >
            {p.name}
          </button>
        ))}
        {!['plan_basic', 'plan_pro', 'plan_enterprise'].includes(activePlanId) && (
          <button 
            onClick={() => handleDeletePlan(activePlanId)}
            className="ml-2 p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-3 border-l-4 border-slate-300 bg-white shadow-sm">
          <span className="label-muted">Plan tier</span>
          <div className="font-bold text-lg text-primary-brand">{currentPlan.name}</div>
        </Card>
        <Card className="p-3 border-l-4 border-sage-brand bg-white shadow-sm">
          <span className="label-muted">Monthly Price ({currentPlan.currency})</span>
          <div className="mt-1">
            <input 
              type="number" 
              value={currentPlan.price}
              onChange={(e) => updatePlanConfig('price', parseInt(e.target.value) || 0)}
              className="w-full font-bold text-lg text-primary-brand bg-transparent border-b border-dashed border-slate-200 focus:border-primary-brand outline-none"
            />
          </div>
        </Card>
        <Card className="p-3 border-l-4 border-primary-brand bg-white shadow-sm">
          <span className="label-muted">Max Team Size</span>
          <div className="mt-1">
            <input 
              type="number" 
              value={currentPlan.maxUsers}
              onChange={(e) => updatePlanConfig('maxUsers', parseInt(e.target.value) || 0)}
              className="w-full font-bold text-lg text-primary-brand bg-transparent border-b border-dashed border-slate-200 focus:border-primary-brand outline-none"
            />
          </div>
        </Card>
        <Card className="p-3 border-l-4 border-purple-400 bg-white shadow-sm">
          <span className="label-muted">Default Policy</span>
          <div className="mt-1">
             <select 
                value={currentPlan.policy}
                onChange={(e) => updatePlanConfig('policy', e.target.value as PolicyType)}
                className="w-full font-bold text-lg text-primary-brand bg-transparent border-b border-dashed border-slate-200 outline-none"
             >
                <option value={PolicyType.HARD}>HARD</option>
                <option value={PolicyType.FUP}>FUP</option>
                <option value={PolicyType.SOFT}>SOFT</option>
             </select>
          </div>
        </Card>
      </div>

      <Card title={`${currentPlan.name} Features Matrix`}>
        <FilterBar 
          activeFilter="all"
          onFilterChange={() => {}}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          options={[{ label: 'All Features', value: 'all' }]}
        />
        <Table headers={['Feature Name', 'Enabled', 'Monthly Limit', 'File Size (MB)', 'Overage Price']}>
          {filteredFeatures.map((f) => {
            const planFeat = currentPlan.features.find(pf => pf.featureKey === f.key);
            if (!planFeat) return null;

            return (
              <tr key={f.key}>
                <td className="font-medium">{f.name}</td>
                <td>
                  <button onClick={() => updateFeatureConfig(f.key, 'enabled', !planFeat.enabled)}>
                    {planFeat.enabled ? <ToggleRight className="text-primary-brand w-6 h-6" /> : <ToggleLeft className="text-text-secondary w-6 h-6" />}
                  </button>
                </td>
                <td>
                  <input 
                    type="number" 
                    value={planFeat.limit}
                    onChange={(e) => updateFeatureConfig(f.key, 'limit', parseInt(e.target.value) || 0)}
                    className="w-24 px-2 py-1 border border-border-brand rounded text-xs focus:ring-1 focus:ring-primary-brand outline-none"
                  />
                </td>
                <td>
                  <input 
                    type="number" 
                    value={planFeat.sizeLimit || 0}
                    onChange={(e) => updateFeatureConfig(f.key, 'sizeLimit', parseInt(e.target.value) || 0)}
                    className="w-20 px-2 py-1 border border-border-brand rounded text-xs focus:ring-1 focus:ring-primary-brand outline-none"
                  />
                </td>
                <td>
                  <div className="flex items-center">
                    <span className="text-[10px] text-slate-400 mr-1">$</span>
                    <input 
                      type="number" 
                      step="0.01"
                      value={planFeat.overagePrice ?? 0}
                      onChange={(e) => updateFeatureConfig(f.key, 'overagePrice', parseFloat(e.target.value) || 0)}
                      disabled={currentPlan.policy !== PolicyType.SOFT}
                      className={`w-16 px-2 py-1 border border-border-brand rounded text-xs focus:ring-1 focus:ring-primary-brand outline-none ${currentPlan.policy !== PolicyType.SOFT ? 'bg-slate-50 cursor-not-allowed opacity-50' : ''}`}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </Table>
      </Card>

      <Dialog 
        isOpen={isCreatePlanModalOpen} 
        onClose={() => setIsCreatePlanModalOpen(false)} 
        title="Create Custom Plan Tier"
        footer={
          <div className="flex justify-end gap-2 p-4 border-t border-border-brand bg-page-bg/30">
            <Button variant="secondary" onClick={() => setIsCreatePlanModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreatePlan} disabled={!newPlanInfo.name}>Init Plan Tier</Button>
          </div>
        }
      >
        <div className="p-6 space-y-4">
          <div className="grid gap-2">
            <label className="label-muted">Plan Name</label>
            <input 
              type="text" 
              value={newPlanInfo.name}
              onChange={(e) => setNewPlanInfo({...newPlanInfo, name: e.target.value})}
              placeholder="e.g. Premium Plus"
              className="px-3 py-2 border border-border-brand rounded text-sm outline-none focus:ring-1 focus:ring-primary-brand"
            />
          </div>
          <div className="grid gap-2">
            <label className="label-muted">Base Configuration Template</label>
            <select 
              value={newPlanInfo.baseTemplateId}
              onChange={(e) => setNewPlanInfo({...newPlanInfo, baseTemplateId: e.target.value})}
              className="px-3 py-2 border border-border-brand rounded text-sm outline-none bg-white focus:ring-1 focus:ring-primary-brand"
            >
              {plans.map(p => <option key={p.id} value={p.id}>{p.name} Template</option>)}
            </select>
          </div>
          <Card className="bg-amber-50 border-amber-100 p-2 text-amber-700">
            <div className="flex gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <p className="text-[10px] leading-tight">
                Creating a new plan will clone the feature matrix from the selected template. You can then configure individual feature limits for the new tier.
              </p>
            </div>
          </Card>
        </div>
      </Dialog>
    </div>
  );
}
