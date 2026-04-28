import React from 'react';
import { Card, Table, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { LifeBuoy, Plus, MessageSquare, Search, Clock, HelpCircle } from 'lucide-react';

export default function ProSupport() {
  const tickets = [
    { id: 'PRO-2241', subject: 'Inconsistent OCR results on specific scanned docs', category: 'Technical', status: 'In Progress', priority: 'High', date: '04-26-2026' },
    { id: 'PRO-2101', subject: 'Upgrading team seats clarification', category: 'Billing', status: 'Resolved', priority: 'Medium', date: '04-25-2026' },
    { id: 'PRO-1952', subject: 'Bulk API integration query', category: 'Support', status: 'Resolved', priority: 'Medium', date: '04-22-2026' },
  ];

  const [isTicketModalOpen, setIsTicketModalOpen] = React.useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Help & Support</h1>
          <p className="text-xs text-slate-500 italic">Priority assistance for editplussign Pro users</p>
        </div>
        <button 
          onClick={() => setIsTicketModalOpen(true)}
          className="px-6 py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-lg hover:bg-black transition-all flex items-center gap-2 uppercase tracking-widest"
        >
          <Plus className="w-4 h-4" /> Raise Ticket
        </button>
      </div>

      <Dialog isOpen={isTicketModalOpen} onClose={() => setIsTicketModalOpen(false)} title="Priority Support Ticket">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Subject</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]"
              placeholder="What do you need help with?"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Technical Issue</option>
                <option>Billing Support</option>
                <option>Account Management</option>
                <option>Custom Feature Request</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Impact Priority</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Standard (P3)</option>
                <option>Urgent (P2)</option>
                <option>Critical (P1)</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-400 uppercase">Detailed Description</label>
             <textarea 
               className="w-full h-32 px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27] resize-none"
               placeholder="Provide context, logs or error messages..."
             ></textarea>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsTicketModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              alert('Support agent assigned. Check your email for ticket ID PRO-2242.');
              setIsTicketModalOpen(false);
            }}>Submit Ticket</Button>
          </div>
        </div>
      </Dialog>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3 bg-white">
          <div className="p-2 bg-orange-50 rounded">
            <MessageSquare className="w-5 h-5 text-orange-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Active Tickets</span>
            <span className="text-lg font-bold text-[#0a1e27]">01</span>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3 bg-white">
          <div className="p-2 bg-[#E6F4EA] rounded">
            <Clock className="w-5 h-5 text-[#1E8E3E]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Response Time</span>
            <span className="text-lg font-bold text-[#0a1e27]">2.1h</span>
          </div>
        </Card>
      </div>

      <Card title="SUPPORT TICKET HISTORY">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="relative w-64">
             <input 
              type="text" 
              placeholder="Filter tickets..." 
              className="w-full pl-8 pr-4 py-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none focus:ring-1 focus:ring-[#0a1e27]"
             />
             <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="flex items-center gap-2">
             <span className="text-[10px] font-bold text-slate-400 uppercase">Status:</span>
             <select className="text-[10px] font-bold bg-white border border-slate-200 rounded px-2 py-1 outline-none">
                <option>All Status</option>
                <option>Active</option>
                <option>Resolved</option>
             </select>
          </div>
        </div>
        <Table headers={['TICKET ID', 'SUBJECT', 'CATEGORY', 'PRIORITY', 'STATUS', 'LAST UPDATED']}>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-slate-50 transition-colors">
              <td className="font-mono text-[11px] font-bold text-slate-500">#{ticket.id}</td>
              <td className="font-bold text-slate-700 text-sm max-w-xs truncate">{ticket.subject}</td>
              <td className="text-[11px] font-medium text-slate-500 uppercase">{ticket.category}</td>
              <td>
                <span className={`text-[10px] font-bold ${
                  ticket.priority === 'High' ? 'text-red-500' : 
                  ticket.priority === 'Medium' ? 'text-orange-500' : 'text-slate-400'
                }`}>
                  {ticket.priority.toUpperCase()}
                </span>
              </td>
              <td>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  ticket.status === 'Resolved' ? 'bg-[#E6F4EA] text-[#1E8E3E]' :
                  ticket.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {ticket.status}
                </span>
              </td>
              <td className="text-[11px] text-slate-400 font-medium">{ticket.date}</td>
            </tr>
          ))}
        </Table>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="KNOWLEDGE BASE" className="border-l-4 border-blue-500">
          <div className="space-y-4">
            {[
              'Maximizing Pro plan feature limits',
              'Collaborative workflows for teams (25 seats)',
              'Advanced security settings for Pro accounts',
              'Automating document workflows with webhooks'
            ].map(item => (
              <div key={item} className="flex items-center justify-between group cursor-pointer border-b border-slate-50 pb-2 last:border-none last:pb-0">
                <span className="text-xs font-medium text-slate-600 group-hover:text-blue-600 transition-colors">{item}</span>
                <HelpCircle className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-400" />
              </div>
            ))}
            <button className="text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:underline pt-2">View all documentation</button>
          </div>
        </Card>

        <Card title="SYSTEM ANNOUNCEMENTS" className="border-l-4 border-emerald-500">
           <div className="space-y-4">
              <div className="p-3 bg-emerald-50/50 rounded border border-emerald-100/50">
                 <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Maintenance</span>
                    <span className="text-[9px] text-emerald-600 font-bold">2 days ago</span>
                 </div>
                 <p className="text-[11px] text-emerald-800/80 leading-relaxed italic">
                   System maintenance completed. Pro users now have access to high-priority execution queues.
                 </p>
              </div>
              <div className="p-3 bg-blue-50/50 rounded border border-blue-100/50 text-xs font-medium">
                 New priority support channel is now active for all Professional accounts.
              </div>
           </div>
        </Card>
      </div>
    </div>
  );
}
