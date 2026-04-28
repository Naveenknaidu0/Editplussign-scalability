import React from 'react';
import { Card, Table, Button } from '../components/ui/EnterpriseComponents';
import { Info, Plus, Search } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title">Foundation Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="secondary">Export Report</Button>
          <Button variant="primary">
            <Plus className="w-4 h-4 inline mr-2" />
            Add Resource
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {[
          { label: 'Active Licenses', value: '1,284', trend: '+12%', color: 'text-green-600' },
          { label: 'Storage Used', value: '4.2 TB', trend: 'of 10 TB', color: 'text-text-secondary' },
          { label: 'Total Documents', value: '14.8k', trend: 'Healthy', color: 'text-green-600' },
          { label: 'System Uptime', value: '99.98%', trend: 'Live', color: 'text-text-secondary' },
        ].map((stat) => (
          <div key={stat.label}>
            <Card className="p-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">{stat.label}</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl font-bold">{stat.value}</span>
                <span className={`text-[10px] font-medium ${stat.color}`}>{stat.trend}</span>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Quick Search" className="lg:col-span-1">
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full pl-9 pr-4 py-2 border border-border-brand rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-primary-brand"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="label-muted">Recent Views</span>
              <div className="text-xs space-y-1">
                <div className="p-1 hover:bg-neutral-50 cursor-pointer rounded-sm border border-transparent hover:border-border-brand">Adams Bridge Portal</div>
                <div className="p-1 hover:bg-neutral-50 cursor-pointer rounded-sm border border-transparent hover:border-border-brand">System Audit Logs</div>
              </div>
            </div>
          </div>
        </Card>

        <Card 
          title="Latest Transactions" 
          className="lg:col-span-2"
          headerAction={
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Filter logs..." 
                className="bg-white border border-border-brand rounded-md px-2 py-0.5 text-[10px] focus:outline-none focus:ring-1 focus:ring-primary-brand"
              />
            </div>
          }
        >
          <Table headers={['ID', 'Entity', 'Status', 'Date']}>
            {[
              { id: '#TR-2001', entity: 'Astra Global Sub', status: 'Success', date: '04-26-2026' },
              { id: '#TR-2002', entity: 'Zenith API Key', status: 'Renewal', date: '04-26-2026' },
              { id: '#TR-2003', entity: 'Beacon Soft Inc', status: 'Success', date: '04-25-2026' },
              { id: '#TR-2004', entity: 'Cloud Nine Support', status: 'Success', date: '04-25-2026' },
            ].map((row) => (
              <tr key={row.id}>
                <td className="font-mono text-[11px]">{row.id}</td>
                <td className="font-medium">{row.entity}</td>
                <td>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${row.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {row.status}
                  </span>
                </td>
                <td className="text-[11px] text-text-secondary">{row.date}</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-50 rounded-full">
            <Info className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h4 className="font-semibold text-sm">System Update Available</h4>
            <p className="text-xs text-text-secondary mt-1">
              Version 4.2.0 foundation update is ready for deployment. This update includes the new Enterprise Adapter Layer.
            </p>
            <Button variant="secondary" className="mt-3 !py-1 !text-xs">Learn More</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
