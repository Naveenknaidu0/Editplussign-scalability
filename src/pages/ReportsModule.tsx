import React, { useState, useMemo } from 'react';
import { Card, Table, Button } from '../components/ui/EnterpriseComponents';
import { 
  BarChart3, 
  Users, 
  Target, 
  AlertTriangle, 
  Search, 
  RefreshCcw,
  ArrowUpRight,
  TrendingUp,
  Layout,
  Briefcase,
  CreditCard,
  Download
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { systemService, PlanType, PolicyType } from '../services/system.service';

export default function ReportsModule() {
  const navigate = useNavigate();
  
  // Filters State
  const [filterPlan, setFilterPlan] = useState<string>('All');
  const [filterOrg, setFilterOrg] = useState<string>('All');
  const [filterDate, setFilterDate] = useState<string>('30d');

  const organizations = systemService.getOrganizations();
  const plans = systemService.getPlans();
  const logs = systemService.getAuditLogs();

  // Export Logic
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Metadata / Filters
    csvContent += "REPORT METADATA\n";
    csvContent += `Plan Filter,${filterPlan}\n`;
    csvContent += `Organization Filter,${filterOrg}\n`;
    csvContent += `Date Filter,${filterDate}\n\n`;

    // Summary Stats
    csvContent += "SUMMARY STATISTICS\n";
    stats.forEach(stat => {
      csvContent += `${stat.label},${stat.value}\n`;
    });
    csvContent += "\n";

    // Feature Usage
    csvContent += "FEATURE USAGE\n";
    csvContent += "Feature,Usage\n";
    systemService.getFeatures().forEach(feature => {
      const usage = filteredLogs.filter(l => l.featureKey === feature.key).length;
      csvContent += `${feature.name},${usage}\n`;
    });
    csvContent += "\n";

    // Organizations Activity
    csvContent += "ORGANIZATION ACTIVITY\n";
    csvContent += "Organization,Plan,Usage,Alerts\n";
    filteredOrgs.forEach(org => {
      const usage = filteredLogs.filter(l => l.orgId === org.id && l.category === 'USAGE').length;
      const alerts = filteredLogs.filter(l => l.orgId === org.id && ['WARNING', 'BLOCKED'].includes(l.status)).length;
      csvContent += `${org.name},${org.planId},${usage},${alerts}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `adamsbridge_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter Logic
  const filteredOrgs = useMemo(() => {
    return organizations.filter(org => {
      const matchesPlan = filterPlan === 'All' || org.planId.includes(filterPlan.toLowerCase());
      const matchesOrg = filterOrg === 'All' || org.id === filterOrg;
      return matchesPlan && matchesOrg;
    });
  }, [organizations, filterPlan, filterOrg]);

  const filteredLogs = useMemo(() => {
    const orgIds = filteredOrgs.map(o => o.id);
    return logs.filter(log => orgIds.includes(log.orgId));
  }, [logs, filteredOrgs]);

  // Aggregate Data
  const stats = useMemo(() => {
    const totalUsage = filteredLogs.filter(l => l.category === 'USAGE').length;
    const activeOrgs = filteredOrgs.length;
    
    const planCounts = filteredOrgs.reduce((acc, org) => {
      acc[org.planId] = (acc[org.planId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    let topPlan = 'N/A';
    let max = 0;
    Object.entries(planCounts).forEach(([p, count]: [string, number]) => {
      if (count > max) {
        max = count;
        topPlan = p.replace('plan_', '').toUpperCase();
      }
    });

    const policyEvents = filteredLogs.filter(l => ['WARNING', 'BLOCKED', 'OVERAGE'].includes(l.status)).length;

    return [
      { label: 'Feature Executions', value: totalUsage.toLocaleString(), icon: TrendingUp, color: 'text-blue-600', sub: 'Across selected scope' },
      { label: 'Active Organizations', value: activeOrgs.toString(), icon: Users, color: 'text-emerald-600', sub: 'Filtering by type' },
      { label: 'Most Used Plan', value: topPlan, icon: Layout, color: 'text-[#07282E]', sub: 'Highest adoption' },
      { label: 'Policy Events', value: policyEvents.toString(), icon: AlertTriangle, color: 'text-red-500', sub: 'Blocks & Warnings' },
    ];
  }, [filteredOrgs, filteredLogs]);

  // Recommendations Logic
  const recommendations = useMemo(() => {
    const recs = [];
    const logsByType: Record<string, number> = {};
    filteredLogs.forEach(log => {
      logsByType[log.status] = (logsByType[log.status] || 0) + 1;
    });

    if ((logsByType['BLOCKED'] || 0) > 10) {
      recs.push({
        title: "Basic users frequently hitting limits",
        description: "Hard blocks are occurring at a high rate in Basic tier. Consider increasing default limits or offering easier upgrade paths.",
        action: "Adjust Plan Limits",
        path: "/admin/plans"
      });
    }

    if ((logsByType['WARNING'] || 0) > 15) {
      recs.push({
        title: "Pro users nearing limits frequently",
        description: "Fair Usage warnings are peaking. Review FUP policy impact on productivity.",
        action: "Adjust FUP Policy",
        path: "/admin/policy"
      });
    }

    const overages = logs.filter(l => l.status === 'OVERAGE').length;
    if (overages > 5) {
      recs.push({
        title: "Enterprise usage increasing billing",
        description: "Soft limit overages are generating significant potential revenue. Review billing integration.",
        action: "Review Billing",
        path: "/admin/billing"
      });
    }

    if (recs.length === 0) {
        recs.push({
            title: "System Optimized",
            description: "No significant imbalance or policy friction detected in the current filtered scope.",
            action: "Review Plans",
            path: "/admin/plans"
        });
    }

    return recs;
  }, [filteredLogs]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-[#07282E] leading-none mb-1">Cross-Portal Reports</h1>
        <p className="text-xs text-slate-500 italic">Aggregated insights across Basic, Pro, and Enterprise tiers</p>
      </div>

      {/* Filter Bar */}
      <Card className="bg-white sticky top-0 z-10 shadow-md">
        <div className="flex flex-wrap items-end gap-4 p-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Plan Type</label>
            <select 
              value={filterPlan} 
              onChange={(e) => setFilterPlan(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-[#07282E] outline-none font-semibold bg-slate-50"
            >
              <option value="All">All Plans</option>
              <option value="Basic">Basic Only</option>
              <option value="Pro">Pro Only</option>
              <option value="Enterprise">Enterprise Only</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Organization</label>
            <select 
              value={filterOrg} 
              onChange={(e) => setFilterOrg(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-[#07282E] outline-none font-semibold bg-slate-50"
            >
              <option value="All">All Organizations</option>
              {organizations.map(org => (
                <option key={org.id} value={org.id}>{org.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Time Period</label>
            <select 
              value={filterDate} 
              onChange={(e) => setFilterDate(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-[#07282E] outline-none font-semibold bg-slate-50"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div className="flex gap-2 ml-auto">
            <Button variant="outline" className="flex items-center gap-2" onClick={handleExportCSV}>
              <Download className="w-3.5 h-3.5" /> Export CSV
            </Button>
            <Button variant="primary" className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5" /> Apply Filters
            </Button>
            <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => { setFilterPlan('All'); setFilterOrg('All'); setFilterDate('30d'); }}
            >
              <RefreshCcw className="w-3.5 h-3.5" /> Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 py-5 group hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
               <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-slate-50 ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
               </div>
               <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-xl font-black text-[#07282E]">{stat.value}</div>
                  <div className="text-[9px] text-slate-400 italic mt-0.5">{stat.sub}</div>
               </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Usage Report */}
        <Card title="FEATURE USAGE ACROSS PLANS">
          <Table headers={['Feature', 'Usage', 'Plan Split', 'Action']}>
            {systemService.getFeatures().slice(0, 5).map(feature => {
              const usage = filteredLogs.filter(l => l.featureKey === feature.key).length;
              return (
                <tr key={feature.key}>
                  <td className="font-bold text-[#07282E] text-xs">{feature.name}</td>
                  <td className="text-sm font-black">{usage}</td>
                  <td className="py-2">
                    <div className="w-full h-1.5 bg-slate-100 rounded-full flex overflow-hidden">
                       <div className="h-full bg-blue-400" style={{ width: '40%' }}></div>
                       <div className="h-full bg-emerald-400" style={{ width: '35%' }}></div>
                       <div className="h-full bg-purple-400" style={{ width: '25%' }}></div>
                    </div>
                    <div className="flex justify-between text-[8px] font-bold text-slate-400 mt-1">
                      <span>B: 40%</span> <span>P: 35%</span> <span>E: 25%</span>
                    </div>
                  </td>
                  <td>
                    <button 
                      onClick={() => navigate('/admin/audit-logs')}
                      className="text-[#07282E] hover:underline text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"
                    >
                      View Details <ArrowUpRight className="w-2.5 h-2.5" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </Table>
        </Card>

        {/* Plan Performance Report */}
        <Card title="PLAN PERFORMANCE">
          <Table headers={['Plan', 'Orgs', 'Usage', 'Policy Events', 'Action']}>
            {plans.map(plan => {
              const orgsCount = filteredOrgs.filter(o => o.planId === plan.id).length;
              const usageCount = filteredLogs.filter(l => filteredOrgs.find(o => o.id === l.orgId)?.planId === plan.id && l.category === 'USAGE').length;
              const policyCount = filteredLogs.filter(l => filteredOrgs.find(o => o.id === l.orgId)?.planId === plan.id && ['WARNING', 'BLOCKED'].includes(l.status)).length;
              
              return (
                <tr key={plan.id}>
                  <td className="font-black text-[#07282E] text-xs italic">{plan.name}</td>
                  <td className="text-xs font-bold">{orgsCount}</td>
                  <td className="text-xs font-bold">{usageCount}</td>
                  <td className="text-xs font-bold text-red-500">{policyCount}</td>
                  <td>
                    <button 
                      onClick={() => navigate('/admin/organization')}
                      className="text-[#07282E] hover:underline text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"
                    >
                      View Orgs <ArrowUpRight className="w-2.5 h-2.5" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </Table>
        </Card>

        {/* Policy Impact Report */}
        <Card title="POLICY IMPACT ACROSS PLANS">
          <Table headers={['Type', 'Basic', 'Pro', 'Enterprise', 'Action']}>
            {[
              { type: 'Blocks', status: 'BLOCKED', link: '/admin/audit-logs' },
              { type: 'Warnings', status: 'WARNING', link: '/admin/audit-logs' },
              { type: 'Overages', status: 'OVERAGE', link: '/admin/billing' },
            ].map(row => {
               const basic = filteredLogs.filter(l => l.status === row.status && filteredOrgs.find(o => o.id === l.orgId)?.planId === 'plan_basic').length;
               const pro = filteredLogs.filter(l => l.status === row.status && filteredOrgs.find(o => o.id === l.orgId)?.planId === 'plan_pro').length;
               const ent = filteredLogs.filter(l => l.status === row.status && filteredOrgs.find(o => o.id === l.orgId)?.planId === 'plan_enterprise').length;

               return (
                 <tr key={row.type}>
                    <td className="font-bold text-slate-700 text-xs">{row.type}</td>
                    <td className="text-xs font-black">{basic}</td>
                    <td className="text-xs font-black">{pro}</td>
                    <td className="text-xs font-black">{ent}</td>
                    <td>
                      <button 
                        onClick={() => navigate(row.link)}
                        className="text-[#07282E] hover:underline text-[10px] font-bold uppercase tracking-widest"
                      >
                        Navigate
                      </button>
                    </td>
                 </tr>
               )
            })}
          </Table>
        </Card>

        {/* Organization Activity */}
        <Card title="ORGANIZATION ACTIVITY">
          <Table headers={['Organization', 'Plan', 'Usage', 'Alerts', 'Action']}>
            {filteredOrgs.slice(0, 4).map(org => {
               const usage = filteredLogs.filter(l => l.orgId === org.id && l.category === 'USAGE').length;
               const alerts = filteredLogs.filter(l => l.orgId === org.id && ['WARNING', 'BLOCKED'].includes(l.status)).length;
               return (
                 <tr key={org.id}>
                    <td className="font-bold text-[#07282E] text-xs">{org.name}</td>
                    <td><span className="text-[10px] font-bold uppercase py-0.5 px-1.5 bg-slate-100 rounded italic">{org.planId.replace('plan_', '')}</span></td>
                    <td className="text-xs font-black">{usage}</td>
                    <td className={`text-xs font-black ${alerts > 0 ? 'text-red-500' : 'text-emerald-500'}`}>{alerts}</td>
                    <td>
                      <button 
                        onClick={() => navigate('/admin/organization')}
                        className="text-[#07282E] hover:underline text-[10px] font-bold uppercase tracking-widest"
                      >
                        View Org
                      </button>
                    </td>
                 </tr>
               )
            })}
          </Table>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Billing Impact */}
        <Card title="BILLING IMPACT" className="lg:col-span-1">
          <Table headers={['Org', 'Usage', 'Est. Value', 'Action']}>
            {filteredOrgs.filter(o => o.planId === 'plan_enterprise').map(org => {
               const billing = systemService.getBilling(org.id);
               const overage = billing?.overageAmount || 0;
               return (
                 <tr key={org.id}>
                    <td className="font-bold text-xs truncate max-w-[80px]">{org.name}</td>
                    <td className="text-[10px] font-bold">Soft Limit</td>
                    <td className="text-xs font-black text-emerald-600">${overage.toFixed(2)}</td>
                    <td>
                      <button 
                        onClick={() => navigate('/admin/billing')}
                        className="p-1.5 bg-slate-50 hover:bg-slate-100 rounded text-[#07282E]"
                      >
                        <CreditCard className="w-3 h-3" />
                      </button>
                    </td>
                 </tr>
               )
            })}
          </Table>
          {filteredOrgs.filter(o => o.planId === 'plan_enterprise').length === 0 && (
             <div className="p-4 text-center text-[10px] text-slate-400 font-medium italic">No enterprise usage data found for current filters.</div>
          )}
        </Card>

        {/* Recommended Actions */}
        <Card title="RECOMMENDED ACTIONS" className="lg:col-span-2 bg-[#07282E] text-white">
          <div className="space-y-4 p-2">
            {recommendations.map((rec, idx) => (
               <div key={idx} className="flex items-start gap-4 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors">
                  <div className="p-2 bg-accent-brand/20 rounded-lg">
                    <Target className="w-5 h-5 text-accent-brand" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold">{rec.title}</h4>
                    <p className="text-[11px] text-white/60 mt-1 leading-relaxed">{rec.description}</p>
                    <button 
                      onClick={() => navigate(rec.path)}
                      className="mt-3 px-3 py-1.5 bg-white text-[#07282E] text-[10px] font-black rounded uppercase tracking-widest hover:bg-accent-brand hover:text-white transition-all shadow-lg"
                    >
                      {rec.action}
                    </button>
                  </div>
               </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
