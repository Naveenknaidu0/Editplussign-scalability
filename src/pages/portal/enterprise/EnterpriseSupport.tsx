import React from 'react';
import { Card, Table, Button, Dialog } from '../../../components/ui/EnterpriseComponents';
import { Plus, MessageSquare, Search, Clock, HelpCircle, User, MessageCircle } from 'lucide-react';

export default function EnterpriseSupport() {
  const [isTicketModalOpen, setIsTicketModalOpen] = React.useState(false);

  const tickets = [
    { id: 'ENT-9942', subject: 'Inquiry: API volume threshold expansion for Q3', category: 'Strategy', status: 'Resolved', priority: 'Urgent', date: '04-26-2026' },
    { id: 'ENT-9811', subject: 'System Integration Audit Request', category: 'Security', status: 'In Progress', priority: 'High', date: '04-25-2026' },
    { id: 'ENT-9705', subject: 'Seat allocation adjustment (Global Org)', category: 'Account', status: 'Resolved', priority: 'Medium', date: '04-22-2026' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-[#0a1e27] leading-none mb-1">Concierge Support</h1>
          <p className="text-xs text-slate-500 italic">Dedicated assistance for editplussign Enterprise partners</p>
        </div>
        <button 
          onClick={() => setIsTicketModalOpen(true)}
          className="px-6 py-2.5 bg-[#0a1e27] text-white text-[11px] font-bold rounded shadow-lg hover:bg-black transition-all flex items-center gap-2 uppercase tracking-widest"
        >
          <Plus className="w-4 h-4" /> New Priority Ticket
        </button>
      </div>

      <Dialog isOpen={isTicketModalOpen} onClose={() => setIsTicketModalOpen(false)} title="Dedicated Concierge Ticket">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Strategic Subject</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]"
              placeholder="Primary topic of discussion..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Consultation Area</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Strategic Expansion</option>
                <option>Security & Audit</option>
                <option>Integration Architecture</option>
                <option>Global Account Mgmt</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Business Urgency</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27]">
                <option>Strategic (P3)</option>
                <option>High Priority (P2)</option>
                <option>Business Critical (P1)</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
             <label className="text-[10px] font-bold text-slate-400 uppercase">Context & Objectives</label>
             <textarea 
               className="w-full h-32 px-3 py-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-[#0a1e27] resize-none"
               placeholder="Please define the desired outcome..."
             ></textarea>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setIsTicketModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => {
              alert('Account Manager notified. A strategy call will be booked within 4 hours.');
              setIsTicketModalOpen(false);
            }}>Submit Priority Request</Button>
          </div>
        </div>
      </Dialog>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3 bg-white">
          <div className="p-2 bg-orange-50 rounded">
            <MessageSquare className="w-5 h-5 text-orange-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Open Requests</span>
            <span className="text-lg font-bold text-[#0a1e27]">01</span>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3 bg-white">
          <div className="p-2 bg-[#E6F4EA] rounded">
            <Clock className="w-5 h-5 text-[#1E8E3E]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase">SLA Compliance</span>
            <span className="text-lg font-bold text-[#0a1e27]">100%</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="SUPPORT TICKET HISTORY" className="lg:col-span-2">
            <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <div className="relative w-64">
                <input 
                type="text" 
                placeholder="Search priority tickets..." 
                className="w-full pl-8 pr-4 py-1.5 bg-white border border-slate-200 rounded text-[11px] outline-none focus:ring-1 focus:ring-[#0a1e27]"
                />
                <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Priority:</span>
                <select className="text-[10px] font-bold bg-white border border-slate-200 rounded px-2 py-1 outline-none">
                    <option>All Tiers</option>
                    <option>Urgent</option>
                    <option>High</option>
                </select>
            </div>
            </div>
            <Table headers={['ID', 'SUBJECT', 'CATEGORY', 'PRIORITY', 'STATUS', 'DATE']}>
            {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-slate-50 transition-colors">
                <td className="font-mono text-[11px] font-bold text-slate-500">#{ticket.id}</td>
                <td className="font-bold text-slate-700 text-[12px] max-w-xs truncate">{ticket.subject}</td>
                <td className="text-[10px] font-bold text-slate-500 uppercase">{ticket.category}</td>
                <td>
                    <span className={`text-[10px] font-bold ${
                    ticket.priority === 'Urgent' ? 'text-red-600' : 
                    ticket.priority === 'High' ? 'text-orange-500' : 'text-slate-400'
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

        <div className="space-y-4">
            <Card title="ACCOUNT MANAGER">
                <div className="flex flex-col items-center py-4 text-center">
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                        <User className="w-8 h-8 text-slate-400" />
                    </div>
                    <h4 className="text-sm font-bold text-[#0a1e27]">Sarah Jenkins</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-4">Sr. Account Executive</p>
                    
                    <button className="w-full py-2 bg-[#0a1e27] text-white text-[10px] font-bold rounded flex items-center justify-center gap-2 hover:bg-black transition-all uppercase tracking-widest shadow-sm">
                        <MessageCircle className="w-3.5 h-3.5" /> Book 1:1 Sync
                    </button>
                    <p className="mt-4 text-[10px] text-slate-400 font-medium italic">Direct line available 09:00 - 18:00 EST</p>
                </div>
            </Card>

            <Card title="HELPDESK RESOURCES">
                <div className="space-y-3">
                    {[
                        'Enterprise Integration Guide (v4.2)',
                        'SLA & Compliance Documentation',
                        'Volume Billing Calculator',
                        'High-Priority Incident Portal'
                    ].map(item => (
                        <div key={item} className="flex items-center justify-between group cursor-pointer border-b border-slate-50 pb-2 last:border-none last:pb-0">
                            <span className="text-[11px] font-medium text-slate-600 group-hover:text-blue-600 transition-colors">{item}</span>
                            <HelpCircle className="w-3 h-3 text-slate-300 group-hover:text-blue-400" />
                        </div>
                    ))}
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
