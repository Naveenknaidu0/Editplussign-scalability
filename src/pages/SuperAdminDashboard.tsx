import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, ProgressBar } from '../components/ui/EnterpriseComponents';
import { Building2, Package, BarChart2, DollarSign, Wallet } from 'lucide-react';
import { useSystem } from '../hooks/useSystem';

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const { plans, auditLogs, organizations } = useSystem();
  
  // Real stats calculation
  const totalOrgs = organizations.length;
  
  const planInfo = useMemo(() => {
    const counts = {
      plan_basic: 0,
      plan_pro: 0,
      plan_enterprise: 0
    };
    
    organizations.forEach(o => {
      counts[o.planId as keyof typeof counts]++;
    });

    const revenue = 
      (counts.plan_pro * 1200) + 
      (counts.plan_enterprise * 24000);

    return {
      stats: [
        { name: 'Basic', count: counts.plan_basic, percentage: Math.round((counts.plan_basic / totalOrgs) * 100), color: 'bg-slate-400' },
        { name: 'Pro', count: counts.plan_pro, percentage: Math.round((counts.plan_pro / totalOrgs) * 100), color: 'bg-orange-400' },
        { name: 'Enterprise', count: counts.plan_enterprise, percentage: Math.round((counts.plan_enterprise / totalOrgs) * 100), color: 'bg-primary-brand' },
      ],
      revenue
    };
  }, [organizations, totalOrgs]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-primary-brand leading-none mb-1">Super Admin Dashboard</h1>
        <p className="text-xs text-slate-500 italic">Central command for editplussign SaaS infrastructure</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card 
          onClick={() => navigate('/admin/organization')}
          className="p-4 shadow-none cursor-pointer hover:border-emerald-200 transition-all border-l-4 border-l-emerald-400"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="label-muted">Total Organizations</span>
              <div className="text-3xl font-bold text-text-primary mt-1">{totalOrgs}</div>
              <span className="text-[10px] text-green-600 font-bold">+12% this month</span>
            </div>
            <div className="p-2 bg-neutral-100 rounded-lg group-hover:bg-emerald-50 transition-colors">
              <Building2 className="w-5 h-5 text-text-secondary group-hover:text-emerald-500 transition-colors" />
            </div>
          </div>
        </Card>

        <Card 
          onClick={() => navigate('/admin/plans')}
          className="p-4 shadow-none cursor-pointer hover:border-orange-200 transition-all border-l-4 border-l-orange-400"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="label-muted">Active Plans</span>
              <div className="text-3xl font-bold text-text-primary mt-1">{plans.length}</div>
              <span className="text-[10px] text-text-secondary">
                {planInfo.stats.map(s => `${s.count} ${s.name}`).join(' / ')}
              </span>
            </div>
            <div className="p-2 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
              <Package className="w-5 h-5 text-orange-400" />
            </div>
          </div>
        </Card>

        <Card 
          onClick={() => navigate('/admin/audit-logs')}
          className="p-4 shadow-none cursor-pointer hover:border-emerald-200 transition-all border-l-4 border-l-emerald-500"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="label-muted">Total Logs</span>
              <div className="text-3xl font-bold text-text-primary mt-1">{auditLogs.length}</div>
              <span className="text-[10px] text-green-600 font-bold">System Integrity OK</span>
            </div>
            <div className="p-2 bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors">
              <BarChart2 className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
        </Card>

        <Card 
          onClick={() => navigate('/admin/reports')}
          className="p-4 shadow-none cursor-pointer hover:border-blue-200 transition-all border-l-4 border-l-blue-400 group"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="label-muted">Reports</span>
              <div className="text-2xl font-bold text-text-primary mt-1">View Insights</div>
              <span className="text-[10px] text-text-secondary italic">Usage, plans & system analytics</span>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
              <BarChart2 className="w-5 h-5 text-blue-500" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Plan Distribution */}
        <Card title="Plan Distribution" className="shadow-none">
          <div className="p-4 space-y-2">
            {planInfo.stats.map(plan => (
              <ProgressBar 
                key={plan.name}
                label={plan.name}
                value={plan.percentage}
                sublabel={`${plan.count} orgs (${plan.percentage}%)`}
                color={plan.color}
              />
            ))}
          </div>
        </Card>

        {/* Quick Access or Summary */}
        <Card title="Quick Access" className="shadow-none">
          <div className="p-4 grid grid-cols-3 gap-2">
            <button 
              onClick={() => navigate('/admin/plans')}
              className="flex flex-col items-center justify-center p-3 border border-border-brand rounded hover:bg-neutral-50 transition-colors gap-2 group"
            >
              <Package className="w-6 h-6 text-orange-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase text-text-secondary">Plans</span>
            </button>
            <button 
              onClick={() => navigate('/admin/billing')}
              className="flex flex-col items-center justify-center p-3 border border-border-brand rounded hover:bg-neutral-50 transition-colors gap-2 group"
            >
              <Wallet className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase text-text-secondary">Billing</span>
            </button>
            <button 
              onClick={() => navigate('/admin/organization')}
              className="flex flex-col items-center justify-center p-3 border border-border-brand rounded hover:bg-neutral-50 transition-colors gap-2 group"
            >
              <Building2 className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase text-text-secondary">Orgs</span>
            </button>
          </div>
        </Card>
      </div>


      {/* Recent Activity Table */}
      <Card title="Centralized Audit Log" className="shadow-none">
        <Table headers={['Timestamp', 'User', 'Category', 'Action', 'Status']}>
          {auditLogs.slice(0, 10).map((log) => (
            <tr key={log.id}>
              <td className="text-[11px] py-3">
                <div className="font-bold">{log.date}</div>
                <div className="text-text-secondary">{log.time}</div>
              </td>
              <td className="text-sm">
                <span className="font-medium">{log.user}</span>
                <div className="text-[10px] text-slate-400 italic">{log.orgId}</div>
              </td>
              <td className="text-xs uppercase font-bold text-slate-500 tracking-wider font-mono">{log.category}</td>
              <td className="text-sm">
                <div className="font-bold text-primary-brand">{log.action}</div>
                <div className="text-[10px] text-text-secondary italic">{log.description}</div>
              </td>
              <td>
                 <span className={`px-2 py-0.5 rounded-[2px] text-[9px] font-bold uppercase tracking-widest ${
                      log.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' : 
                      log.status === 'WARNING' ? 'bg-orange-50 text-orange-600' : 
                      'bg-red-50 text-red-600'
                    }`}>
                      {log.status}
                    </span>
              </td>
            </tr>
          ))}
          {auditLogs.length === 0 && (
             <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400 italic text-xs">No activity logs recorded yet.</td>
             </tr>
          )}
        </Table>
      </Card>
    </div>
  );
}

