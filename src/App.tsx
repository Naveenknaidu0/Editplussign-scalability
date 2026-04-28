/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import PlansModule from './pages/PlansModule';
import PolicyModule from './pages/PolicyModule';
import OrganizationModule from './pages/OrganizationModule';
import BillingModule from './pages/BillingModule';
import ReportsModule from './pages/ReportsModule';
import AuditLogsModule from './pages/AuditLogsModule';
import Login from './pages/Login';
import BasicDashboard from './pages/portal/basic/BasicDashboard';
import BasicUsage from './pages/portal/basic/BasicUsage';
import BasicBilling from './pages/portal/basic/BasicBilling';
import BasicSupport from './pages/portal/basic/BasicSupport';
import BasicAuditLogs from './pages/portal/basic/BasicAuditLogs';
import BasicProfile from './pages/portal/basic/BasicProfile';
import ProDashboard from './pages/portal/pro/ProDashboard';
import ProUsage from './pages/portal/pro/ProUsage';
import ProBilling from './pages/portal/pro/ProBilling';
import ProSupport from './pages/portal/pro/ProSupport';
import ProAuditLogs from './pages/portal/pro/ProAuditLogs';
import ProProfile from './pages/portal/pro/ProProfile';
import EnterpriseDashboard from './pages/portal/enterprise/EnterpriseDashboard';
import EnterpriseUsage from './pages/portal/enterprise/EnterpriseUsage';
import EnterpriseBilling from './pages/portal/enterprise/EnterpriseBilling';
import EnterpriseSupport from './pages/portal/enterprise/EnterpriseSupport';
import EnterpriseAuditLogs from './pages/portal/enterprise/EnterpriseAuditLogs';
import EnterpriseProfile from './pages/portal/enterprise/EnterpriseProfile';
import AuthGuard from './guards/AuthGuard';
import { authService } from './services/auth.service';

// Role Redirector Component
const RoleRedirector = () => {
  const role = authService.getRole();
  if (!authService.isAuthenticated()) return <Navigate to="/login" replace />;
  
  switch (role) {
    case 'super_admin': return <Navigate to="/admin" replace />;
    case 'pro_admin': return <Navigate to="/pro" replace />;
    case 'enterprise_admin': return <Navigate to="/enterprise" replace />;
    default: return <Navigate to="/app/dashboard" replace />;
  }
};

// Placeholder pages for Foundation Structure
const PlaceholderPage = ({ name }: { name: string }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="page-title">{name} Portal</h1>
      <div className="text-[10px] font-bold uppercase tracking-widest text-orange-500 bg-orange-50 px-2 py-1 rounded border border-orange-100">
        Role: {authService.getRole()?.replace('_', ' ')}
      </div>
    </div>
    <div className="bg-white border border-border-brand border-dashed p-10 rounded shadow-sm flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 bg-page-bg rounded-full flex items-center justify-center mb-4 border border-border-brand">
        <span className="text-2xl text-orange-400">🏗️</span>
      </div>
      <div className="text-text-secondary mb-2 italic font-medium">Module: {name.toLowerCase().replace(' ', '_')}</div>
      <p className="text-sm text-text-secondary max-w-md leading-relaxed">
        This is a foundation anchor for the <strong>{name}</strong> module. 
        The design system is locked and the session is locally persisted.
      </p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Portals */}
        <Route path="/app" element={<AuthGuard><AppLayout /></AuthGuard>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<BasicDashboard />} />
          <Route path="usage" element={<BasicUsage />} />
          <Route path="billing" element={<BasicBilling />} />
          <Route path="support" element={<BasicSupport />} />
          <Route path="audit" element={<BasicAuditLogs />} />
          <Route path="profile" element={<BasicProfile />} />
        </Route>

        <Route path="/admin" element={<AuthGuard><AppLayout /></AuthGuard>}>
          <Route index element={<SuperAdminDashboard />} />
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="plans" element={<PlansModule />} />
          <Route path="policy" element={<PolicyModule />} />
          <Route path="organization" element={<OrganizationModule />} />
          <Route path="billing" element={<BillingModule />} />
          <Route path="reports" element={<ReportsModule />} />
          <Route path="audit-logs" element={<AuditLogsModule />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        <Route path="/pro" element={<AuthGuard><AppLayout /></AuthGuard>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<ProDashboard />} />
          <Route path="usage" element={<ProUsage />} />
          <Route path="billing" element={<ProBilling />} />
          <Route path="support" element={<ProSupport />} />
          <Route path="audit" element={<ProAuditLogs />} />
          <Route path="profile" element={<ProProfile />} />
          <Route path="*" element={<Navigate to="/pro/dashboard" replace />} />
        </Route>

        <Route path="/enterprise" element={<AuthGuard><AppLayout /></AuthGuard>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EnterpriseDashboard />} />
          <Route path="usage" element={<EnterpriseUsage />} />
          <Route path="billing" element={<EnterpriseBilling />} />
          <Route path="support" element={<EnterpriseSupport />} />
          <Route path="audit" element={<EnterpriseAuditLogs />} />
          <Route path="profile" element={<EnterpriseProfile />} />
          <Route path="*" element={<Navigate to="/enterprise/dashboard" replace />} />
        </Route>

        {/* Global Redirects */}
        <Route path="/" element={<RoleRedirector />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

