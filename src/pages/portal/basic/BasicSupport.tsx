import React from 'react';
import { Card, Table, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { LifeBuoy, Plus, MessageSquare, Search, Clock, HelpCircle } from 'lucide-react';

export default function BasicSupport() {
  const tickets = [
    { id: 'TIC-9021', subject: 'API access timeout on production', category: 'Technical', status: 'In Progress', priority: 'High', date: '04-26-2026' },
    { id: 'TIC-8842', subject: 'Documentation query regarding OCR', category: 'Product', status: 'Resolved', priority: 'Medium', date: '04-24-2026' },
    { id: 'TIC-8715', subject: 'Invoice download error', category: 'Billing', status: 'Pending', priority: 'Low', date: '04-22-2026' },
  ];

  const [isTicketModalOpen, setIsTicketModalOpen] = React.useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Help & Support</h1>
          <p className="text-xs text-slate-500 italic">Access documentation or connect with our support team</p>
        </div>
        <button 
          onClick={() => setIsTicketModalOpen(true)}
          className="px-6 py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-lg hover:bg-black transition-all flex items-center gap-2 uppercase tracking-widest"
        >
          <Plus className="w-4 h-4" /> Raise Ticket
        </button>
      </div>

      <Dialog isOpen={isTicketModalOpen} onClose={() => setIsTicketModalOpen(false)} title="Create Support Ticket">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Subject</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]"
              placeholder="Brief description of the issue..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Technical</option>
                <option>Billing</option>
                <option>Product Query</option>
                <option>Feature Request</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Priority</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Normal</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
             <textarea 
               className="w-full h-32 px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27] resize-none"
               placeholder="Please provide full details..."
             ></textarea>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsTicketModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              alert('Ticket raised successfully. You will receive a notification shortly.');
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
            <span className="text-lg font-bold text-[#0a1e27]">02</span>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3 bg-white">
          <div className="p-2 bg-[#E6F4EA] rounded">
            <Clock className="w-5 h-5 text-[#1E8E3E]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Response Time</span>
            <span className="text-lg font-bold text-[#0a1e27]">4.5h</span>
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
              'Getting started with AdamsBridge portal',
              'Understanding usage enforcement and limits',
              'How to configure your first API integration',
              'Troubleshooting common document processing errors'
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
                   System maintenance completed for the core engine API layer. Version 4.2.1 is now live for all users.
                 </p>
              </div>
              <div className="p-3 bg-blue-50/50 rounded border border-blue-100/50 text-xs font-medium">
                 New documentation for Bulk Upload features is now available in the Help Center.
              </div>
           </div>
        </Card>
      </div>
    </div>
  );
}
