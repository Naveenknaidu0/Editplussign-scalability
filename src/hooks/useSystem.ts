
import { useState, useEffect, useCallback } from 'react';
import { systemService, PlanType, PolicyType } from '../services/system.service';
import { authService } from '../services/auth.service';

export function useSystem() {
  const [state, setState] = useState({
    orgId: '',
    role: authService.getRole(),
    currentPlan: null as any,
    effectiveFeatures: [] as any[],
    features: [] as any[],
    usage: {
      totalPercentage: 0,
      nearLimitCount: 0,
      isBlocked: false,
      featureUsage: {} as Record<string, number>
    },
    billing: null as any,
    auditLogs: [] as any[],
    plans: systemService.getPlans(),
    organizations: systemService.getOrganizations(),
    fupThreshold: systemService.getFupThreshold()
  });

  const refresh = useCallback(() => {
    const role = authService.getRole();
    let orgId = '';
    if (role === 'basic_user') orgId = 'org_basic';
    if (role === 'pro_admin') orgId = 'org_pro';
    if (role === 'enterprise_admin') orgId = 'org_enterprise';

    if (orgId) {
      const org = systemService.getOrganizations().find(o => o.id === orgId);
      const currentPlan = systemService.getPlans().find(p => p.id === org?.planId);
      const effectiveFeatures = systemService.getEffectiveFeatures(orgId);
      const featureUsage = systemService.getOrgUsage(orgId);
      const billing = systemService.getBilling(orgId);
      const auditLogs = systemService.getAuditLogs(orgId);

      // Advanced usage calcs
      let totalUsed = 0;
      let totalLimit = 0;
      let nearLimitCount = 0;
      let isBlocked = false;

      effectiveFeatures.forEach(f => {
        const used = featureUsage[f.key] || 0;
        totalUsed += used;
        totalLimit += f.limit;
        if (f.limit > 0 && used >= f.limit * 0.8 && used < f.limit) nearLimitCount++;
        if (f.limit > 0 && used >= f.limit) isBlocked = true;
      });

      const totalPercentage = totalLimit > 0 ? Math.round((totalUsed / totalLimit) * 100) : 0;

      setState(prev => ({ 
        ...prev, 
        orgId, 
        role, 
        currentPlan,
        effectiveFeatures, 
        features: effectiveFeatures,
        usage: {
          totalPercentage,
          nearLimitCount,
          isBlocked,
          featureUsage
        }, 
        billing, 
        auditLogs, 
        organizations: systemService.getOrganizations(),
        fupThreshold: systemService.getFupThreshold()
      }));
    } else if (role === 'super_admin') {
      const auditLogs = systemService.getAuditLogs();
      setState(prev => ({ 
        ...prev, 
        role, 
        auditLogs, 
        organizations: systemService.getOrganizations(),
        fupThreshold: systemService.getFupThreshold()
      }));
    }
  }, []);

  useEffect(() => {
    refresh();
    return systemService.subscribe(refresh);
  }, [refresh]);

  const executeFeature = async (featureKey: string) => {
    const user = authService.getUser().name || 'Unknown User';
    const result = systemService.executeFeature(state.orgId, user, featureKey);
    refresh();
    return result;
  };

  const updateOrgPlan = (orgId: string, planId: string) => {
    systemService.updateOrgPlan(orgId, planId);
    refresh();
  };

  const updatePlanPolicy = (planId: string, policy: PolicyType) => {
    systemService.updatePlanPolicy(planId, policy);
    refresh();
  };

  const updateFupThreshold = (threshold: number) => {
    systemService.updateFupThreshold(threshold);
    refresh();
  };

  return {
    ...state,
    executeFeature,
    updateOrgPlan,
    updatePlanPolicy,
    updateFupThreshold,
    refresh
  };
}
