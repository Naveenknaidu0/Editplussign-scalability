import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Grid, 
  FileEdit, 
  PenTool, 
  Send, 
  ClipboardList,
  FolderOpen,
  Settings,
  Users,
  LayoutDashboard, 
  Package, 
  ShieldAlert, 
  Building2, 
  CreditCard, 
  History,
  BarChart3,
  LifeBuoy,
  UserCircle,
  Info,
  RotateCcw,
  LogOut
} from 'lucide-react';
import { authService, UserRole } from '../../services/auth.service';

const getMenuItems = (role: UserRole | ''): { label: string, icon: any, path: string }[] => {
  if (role === 'super_admin') {
    return [
      { label: 'Admin Dashboard', icon: Grid, path: '/admin' },
      { label: 'Plans', icon: Package, path: '/admin/plans' },
      { label: 'Policy', icon: ShieldAlert, path: '/admin/policy' },
      { label: 'Organization', icon: Building2, path: '/admin/organization' },
      { label: 'Billing', icon: CreditCard, path: '/admin/billing' },
      { label: 'Reports', icon: BarChart3, path: '/admin/reports' },
      { label: 'Audit Logs', icon: History, path: '/admin/audit-logs' },
    ];
  }
  
  if (role === 'pro_admin') {
    return [
      { label: 'Sign Dashboard', icon: Grid, path: '/pro/dashboard' },
      { label: 'Feature Usage', icon: BarChart3, path: '/pro/usage' },
      { label: 'Billing', icon: CreditCard, path: '/pro/billing' },
      { label: 'Support', icon: LifeBuoy, path: '/pro/support' },
      { label: 'Audit Logs', icon: History, path: '/pro/audit' },
      { label: 'Profile', icon: UserCircle, path: '/pro/profile' },
    ];
  }
  
  if (role === 'enterprise_admin') {
    return [
      { label: 'Sign Dashboard', icon: Grid, path: '/enterprise/dashboard' },
      { label: 'Feature Usage', icon: BarChart3, path: '/enterprise/usage' },
      { label: 'Billing', icon: CreditCard, path: '/enterprise/billing' },
      { label: 'Support', icon: LifeBuoy, path: '/enterprise/support' },
      { label: 'Audit Logs', icon: History, path: '/enterprise/audit' },
      { label: 'Profile', icon: UserCircle, path: '/enterprise/profile' },
    ];
  }
  
  // Default/Basic User items
  return [
    { label: 'Sign Dashboard', icon: Grid, path: '/app/dashboard' },
    { label: 'Feature Usage', icon: BarChart3, path: '/app/usage' },
    { label: 'Billing', icon: CreditCard, path: '/app/billing' },
    { label: 'Support', icon: LifeBuoy, path: '/app/support' },
    { label: 'Audit Logs', icon: History, path: '/app/audit' },
    { label: 'Profile', icon: UserCircle, path: '/app/profile' },
  ];
};

// Simple substitute since ShieldCheck wasn't in original list but used in my logic
const ShieldCheckIconSubstitute = ShieldAlert;

export default function Sidebar() {
  const role = authService.getRole();
  const menuItems = getMenuItems(role);

  return (
    <aside className="w-56 bg-white flex flex-col border-r border-slate-200/60 shrink-0 z-10">
      <nav className="flex-1 py-4 flex flex-col overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-5 py-3 text-[14px] font-medium transition-all group relative
              ${isActive 
                ? 'bg-[#FBE6C9] text-[#07282E]' 
                : 'text-[#475569] hover:bg-slate-50'}
            `}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-1 bottom-1 w-1 bg-[#F0B37E] rounded-r shadow-sm" />
                )}
                <item.icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? 'text-[#07282E]' : 'text-[#64748B] group-hover:text-[#475569]'}`} />
                <span className={isActive ? 'font-semibold' : ''}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
