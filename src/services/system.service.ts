
import { UserRole } from './auth.service';

export enum PlanType {
  BASIC = 'BASIC',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE'
}

export enum PolicyType {
  HARD = 'HARD',
  FUP = 'FUP',
  SOFT = 'SOFT'
}

export interface Feature {
  key: string;
  name: string;
  description: string;
  unit: string;
}

export interface PlanFeatureConfig {
  featureKey: string;
  limit: number;
  sizeLimit?: number; // in MB or specific string for 'Unlimited'
  enabled: boolean;
  overagePrice?: number;
}

export interface Plan {
  id: string;
  name: string;
  policy: PolicyType;
  price: number;
  currency: string;
  maxUsers: number;
  features: PlanFeatureConfig[];
}

export interface Organization {
  id: string;
  name: string;
  email: string;
  planId: string;
  overrides: Record<string, { limit?: number; sizeLimit?: number; enabled?: boolean }>; // featureKey -> overrides
  addOns: string[]; 
}

export interface UsageRecord {
  orgId: string;
  usage: Record<string, number>; 
}

export interface AuditLog {
  id: string;
  timestamp: string;
  date: string;
  time: string;
  user: string;
  orgId: string;
  featureKey?: string;
  category: string;
  action: string;
  description: string;
  status: 'SUCCESS' | 'WARNING' | 'BLOCKED' | 'OVERAGE';
  metadata: any;
}

export interface BillingRecord {
  orgId: string;
  overageAmount: number;
  lastCalculated: string;
}

class SystemService {
  private plans: Plan[] = [
    {
      id: 'plan_basic',
      name: 'Basic',
      policy: PolicyType.HARD,
      price: 0,
      currency: '$',
      maxUsers: 5,
      features: [
        { featureKey: 'merge_pdf', limit: 25, sizeLimit: 100, enabled: true },
        { featureKey: 'split_pdf', limit: 1, sizeLimit: 100, enabled: true },
        { featureKey: 'compress_pdf', limit: 2, sizeLimit: 200, enabled: true },
        { featureKey: 'office_to_pdf', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'word_to_pdf', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'powerpoint_to_pdf', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'excel_to_pdf', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'pdf_to_office', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'pdf_to_word', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'pdf_to_powerpoint', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'pdf_to_excel', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'ocr_pdf', limit: 1, sizeLimit: 15, enabled: true },
        { featureKey: 'pdf_to_jpg', limit: 2, sizeLimit: 25, enabled: true },
        { featureKey: 'image_to_pdf', limit: 20, sizeLimit: 40, enabled: true },
        { featureKey: 'add_page_numbers', limit: 2, sizeLimit: 100, enabled: true },
        { featureKey: 'add_watermark', limit: 2, sizeLimit: 100, enabled: true },
        { featureKey: 'rotate_pdf', limit: 20, sizeLimit: 100, enabled: true },
        { featureKey: 'unlock_pdf', limit: 2, sizeLimit: 100, enabled: true },
        { featureKey: 'protect_pdf', limit: 2, sizeLimit: 100, enabled: true },
        { featureKey: 'organize_pdf', limit: 5, sizeLimit: 100, enabled: true },
        { featureKey: 'bookmark_pdf', limit: 1, sizeLimit: 100, enabled: true },
        { featureKey: 'manage_pdf', limit: 1, sizeLimit: 100, enabled: true },
        { featureKey: 'edit_pdf', limit: 1, sizeLimit: 100, enabled: true },
        { featureKey: 'sign_pdf_task', limit: 3, sizeLimit: 50, enabled: true },
        { featureKey: 'redact_pdf', limit: 1, sizeLimit: 400, enabled: true },
        { featureKey: 'compare_pdf', limit: 1, sizeLimit: 400, enabled: true },
        { featureKey: 'crop_pdf', limit: 1, sizeLimit: 100, enabled: true },
        // eSign Basic
        { featureKey: 'esign_sign_yourself', limit: 5, enabled: true },
        { featureKey: 'esign_request_signature', limit: 3, enabled: true },
        { featureKey: 'esign_templates', limit: 10, enabled: true },
        { featureKey: 'esign_draft', limit: 20, enabled: true },
        { featureKey: 'esign_history', limit: 20, enabled: true },
        { featureKey: 'esign_contacts', limit: 5, enabled: true },
        { featureKey: 'esign_widget', limit: 0, enabled: false },
        { featureKey: 'esign_rbac', limit: 0, enabled: false },
      ]
    },
    {
      id: 'plan_pro',
      name: 'Pro',
      policy: PolicyType.FUP,
      price: 49,
      currency: '$',
      maxUsers: 25,
      features: [
        { featureKey: 'merge_pdf', limit: 500, sizeLimit: 4096, enabled: true },
        { featureKey: 'split_pdf', limit: 1, sizeLimit: 4096, enabled: true },
        { featureKey: 'compress_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'office_to_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'word_to_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'powerpoint_to_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'excel_to_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'pdf_to_office', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'pdf_to_word', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'pdf_to_powerpoint', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'pdf_to_excel', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'ocr_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'pdf_to_jpg', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'image_to_pdf', limit: 80, sizeLimit: 4096, enabled: true },
        { featureKey: 'add_page_numbers', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'add_watermark', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'rotate_pdf', limit: 80, sizeLimit: 4096, enabled: true },
        { featureKey: 'unlock_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'protect_pdf', limit: 80, sizeLimit: 4096, enabled: true },
        { featureKey: 'organize_pdf', limit: 20, sizeLimit: 4096, enabled: true },
        { featureKey: 'bookmark_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'manage_pdf', limit: 10, sizeLimit: 4096, enabled: true },
        { featureKey: 'edit_pdf', limit: 1, sizeLimit: 100, enabled: true },
        { featureKey: 'sign_pdf_task', limit: 5, sizeLimit: 50, enabled: true },
        { featureKey: 'redact_pdf', limit: 1, sizeLimit: 400, enabled: true },
        { featureKey: 'compare_pdf', limit: 1, sizeLimit: 400, enabled: true },
        { featureKey: 'crop_pdf', limit: 1, sizeLimit: 4096, enabled: true },
        // eSign Pro
        { featureKey: 'esign_sign_yourself', limit: 10000, enabled: true }, // Unlimited
        { featureKey: 'esign_request_signature', limit: 10000, enabled: true },
        { featureKey: 'esign_templates', limit: 10000, enabled: true },
        { featureKey: 'esign_draft', limit: 10000, enabled: true },
        { featureKey: 'esign_history', limit: 10000, enabled: true },
        { featureKey: 'esign_contacts', limit: 10000, enabled: true },
        { featureKey: 'esign_widget', limit: 1, enabled: true },
        { featureKey: 'esign_rbac', limit: 1, enabled: true },
      ]
    },
    {
      id: 'plan_enterprise',
      name: 'Enterprise',
      policy: PolicyType.SOFT,
      price: 999,
      currency: '$',
      maxUsers: 100,
      features: [
        { featureKey: 'merge_pdf', limit: 500, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'split_pdf', limit: 1, sizeLimit: 6144, enabled: true, overagePrice: 0.05 },
        { featureKey: 'compress_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.15 },
        { featureKey: 'office_to_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'word_to_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'powerpoint_to_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'excel_to_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'pdf_to_office', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.25 },
        { featureKey: 'pdf_to_word', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.25 },
        { featureKey: 'pdf_to_powerpoint', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.25 },
        { featureKey: 'pdf_to_excel', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.25 },
        { featureKey: 'ocr_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.50 },
        { featureKey: 'pdf_to_jpg', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'image_to_pdf', limit: 80, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'add_page_numbers', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.05 },
        { featureKey: 'add_watermark', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.05 },
        { featureKey: 'rotate_pdf', limit: 80, sizeLimit: 6144, enabled: true, overagePrice: 0.05 },
        { featureKey: 'unlock_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'protect_pdf', limit: 80, sizeLimit: 6144, enabled: true, overagePrice: 0.20 },
        { featureKey: 'organize_pdf', limit: 20, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'bookmark_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'manage_pdf', limit: 10, sizeLimit: 6144, enabled: true, overagePrice: 0.10 },
        { featureKey: 'edit_pdf', limit: 1, sizeLimit: 100, enabled: true, overagePrice: 1.00 },
        { featureKey: 'sign_pdf_task', limit: 5, sizeLimit: 50, enabled: true, overagePrice: 2.00 },
        { featureKey: 'redact_pdf', limit: 1, sizeLimit: 400, enabled: true, overagePrice: 1.50 },
        { featureKey: 'compare_pdf', limit: 1, sizeLimit: 400, enabled: true, overagePrice: 2.00 },
        { featureKey: 'crop_pdf', limit: 1, sizeLimit: 6144, enabled: true, overagePrice: 0.50 },
        // eSign Enterprise
        { featureKey: 'esign_sign_yourself', limit: 10000, enabled: true, overagePrice: 0.50 },
        { featureKey: 'esign_request_signature', limit: 10000, enabled: true, overagePrice: 1.00 },
        { featureKey: 'esign_templates', limit: 10000, enabled: true },
        { featureKey: 'esign_draft', limit: 10000, enabled: true },
        { featureKey: 'esign_history', limit: 10000, enabled: true },
        { featureKey: 'esign_contacts', limit: 10000, enabled: true },
        { featureKey: 'esign_widget', limit: 1, enabled: true },
        { featureKey: 'esign_rbac', limit: 1, enabled: true },
      ]
    }
  ];

  private features: Feature[] = [
    { key: 'merge_pdf', name: 'Merge PDF', description: 'Combine multiple PDF files into one', unit: 'Tasks' },
    { key: 'split_pdf', name: 'Split PDF', description: 'Separate pages from a PDF document', unit: 'Tasks' },
    { key: 'compress_pdf', name: 'Compress PDF', description: 'Reduce PDF file size', unit: 'Tasks' },
    { key: 'office_to_pdf', name: 'Office to PDF', description: 'Convert Office docs to PDF', unit: 'Tasks' },
    { key: 'word_to_pdf', name: 'Word to PDF', description: 'Convert Word to PDF', unit: 'Tasks' },
    { key: 'powerpoint_to_pdf', name: 'PowerPoint to PDF', description: 'Convert PPT to PDF', unit: 'Tasks' },
    { key: 'excel_to_pdf', name: 'Excel to PDF', description: 'Convert Excel to PDF', unit: 'Tasks' },
    { key: 'pdf_to_office', name: 'PDF to Office', description: 'Convert PDF to Office', unit: 'Tasks' },
    { key: 'pdf_to_word', name: 'PDF to Word', description: 'Convert PDF to Word', unit: 'Tasks' },
    { key: 'pdf_to_powerpoint', name: 'PDF to PowerPoint', description: 'Convert PDF to PPT', unit: 'Tasks' },
    { key: 'pdf_to_excel', name: 'PDF to Excel', description: 'Convert PDF to Excel', unit: 'Tasks' },
    { key: 'ocr_pdf', name: 'OCR PDF', description: 'OCR for PDF processing', unit: 'Tasks' },
    { key: 'pdf_to_jpg', name: 'PDF to JPG', description: 'Convert PDF to Images', unit: 'Tasks' },
    { key: 'image_to_pdf', name: 'Image to PDF', description: 'Convert Images to PDF', unit: 'Tasks' },
    { key: 'add_page_numbers', name: 'Add Page Numbers', description: 'Insert page numbers', unit: 'Tasks' },
    { key: 'add_watermark', name: 'Add Watermark', description: 'Insert watermarks', unit: 'Tasks' },
    { key: 'rotate_pdf', name: 'Rotate PDF', description: 'Rotate PDF pages', unit: 'Tasks' },
    { key: 'unlock_pdf', name: 'Unlock PDF', description: 'Remove PDF passwords', unit: 'Tasks' },
    { key: 'protect_pdf', name: 'Protect PDF', description: 'Encrypt PDF files', unit: 'Tasks' },
    { key: 'organize_pdf', name: 'Organize PDF Pages', description: 'Rearrange pages', unit: 'Tasks' },
    { key: 'bookmark_pdf', name: 'Bookmark PDF', description: 'Add bookmarks', unit: 'Tasks' },
    { key: 'manage_pdf', name: 'Manage PDF', description: 'Document management', unit: 'Tasks' },
    { key: 'edit_pdf', name: 'Edit PDF', description: 'Direct PDF editing', unit: 'Tasks' },
    { key: 'sign_pdf_task', name: 'Sign PDF (PDF Tool)', description: 'Sign PDF tool tasks', unit: 'Tasks' },
    { key: 'redact_pdf', name: 'Redact PDF', description: 'Securely hide info', unit: 'Tasks' },
    { key: 'compare_pdf', name: 'Compare PDF', description: 'Find differences', unit: 'Tasks' },
    { key: 'crop_pdf', name: 'Crop PDF', description: 'Trim PDF pages', unit: 'Tasks' },
    // eSign
    { key: 'esign_sign_yourself', name: 'eSign: Sign Yourself', description: 'Personal signing', unit: 'Docs/Mo' },
    { key: 'esign_request_signature', name: 'eSign: Request Signature', description: 'Send for signing', unit: 'Docs/Mo' },
    { key: 'esign_templates', name: 'eSign: Templates', description: 'Document templates', unit: 'Templates/Mo' },
    { key: 'esign_draft', name: 'eSign: Draft', description: 'Saved drafts', unit: 'Drafts/Mo' },
    { key: 'esign_history', name: 'eSign: History', description: 'Audit history', unit: 'Records/Mo' },
    { key: 'esign_contacts', name: 'eSign: Contacts', description: 'Contact list', unit: 'Contacts' },
    { key: 'esign_widget', name: 'eSign: Widget Configuration', description: 'Widget settings', unit: 'Toggle' },
    { key: 'esign_rbac', name: 'eSign: RBAC', description: 'Role based access', unit: 'Toggle' },
  ];

  private organizations: Organization[] = [
    { id: 'org_basic', name: 'Basic User Corp', email: 'basic@example.com', planId: 'plan_basic', overrides: {}, addOns: [] },
    { id: 'org_pro', name: 'AdamsBridge Pro', email: 'pro@example.com', planId: 'plan_pro', overrides: {}, addOns: [] },
    { id: 'org_enterprise', name: 'AdamsBridge HQ', email: 'ent@example.com', planId: 'plan_enterprise', overrides: {}, addOns: [] }
  ];

  private usage: Record<string, Record<string, number>> = {
    'org_basic': { 'merge_pdf': 4, 'split_pdf': 1, 'compress_pdf': 1 },
    'org_pro': { 'merge_pdf': 412, 'split_pdf': 1, 'compress_pdf': 8, 'esign_sign_yourself': 50 },
    'org_enterprise': { 'merge_pdf': 450, 'split_pdf': 1, 'compress_pdf': 11, 'esign_sign_yourself': 120 }
  };

  private auditLogs: AuditLog[] = [];
  private billing: Record<string, BillingRecord> = {};
  private fupThreshold: number = 80;
  private listeners: (() => void)[] = [];

  constructor() {}

  // --- Listener Pattern ---
  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  // --- Core Engines ---

  getEffectiveFeatures(orgId: string) {
    const org = this.organizations.find(o => o.id === orgId);
    if (!org) return [];

    const plan = this.plans.find(p => p.id === org.planId);
    if (!plan) return [];

    return this.features.map(f => {
      const planConfig = plan.features.find(pf => pf.featureKey === f.key);
      const baseLimit = planConfig ? planConfig.limit : 0;
      const baseSizeLimit = planConfig ? planConfig.sizeLimit : 0;
      const baseEnabled = planConfig ? planConfig.enabled : false;
      
      const override = org.overrides[f.key] || {};
      
      return {
        ...f,
        limit: override.limit !== undefined ? override.limit : baseLimit,
        sizeLimit: override.sizeLimit !== undefined ? override.sizeLimit : baseSizeLimit,
        enabled: override.enabled !== undefined ? override.enabled : baseEnabled,
        policy: plan.policy
      };
    });
  }

  getOrgUsage(orgId: string) {
    return this.usage[orgId] || {};
  }

  applyPolicy(featureKey: string, limit: number, currentUsage: number, policy: PolicyType) {
    const result = {
      isBlocked: false,
      isWarning: false,
      isBilling: false,
      status: 'ACTIVE' as 'ACTIVE' | 'WARNING' | 'BLOCKED' | 'OVERAGE'
    };

    if (policy === PolicyType.HARD) {
      if (currentUsage >= limit) {
        result.isBlocked = true;
        result.status = 'BLOCKED';
      }
    } else if (policy === PolicyType.FUP) {
      if (currentUsage >= limit) {
        result.isBlocked = true;
        result.status = 'BLOCKED';
      } else if (currentUsage >= limit * (this.fupThreshold / 100)) {
        result.isWarning = true;
        result.status = 'WARNING';
      }
    } else if (policy === PolicyType.SOFT) {
      if (currentUsage >= limit) {
        result.isBilling = true;
        result.status = 'OVERAGE';
      }
    }

    return result;
  }

  executeFeature(orgId: string, user: string, featureKey: string) {
    const org = this.organizations.find(o => o.id === orgId);
    if (!org) return { success: false, message: 'Org not found' };

    const effectiveFeatures = this.getEffectiveFeatures(orgId);
    const feature = effectiveFeatures.find(f => f.key === featureKey);
    if (!feature) return { success: false, message: 'Feature not found' };
    if (!feature.enabled) return { success: false, message: 'Feature disabled on this plan' };

    const currentUsage = this.getOrgUsage(orgId)[featureKey] || 0;
    const policyResult = this.applyPolicy(featureKey, feature.limit, currentUsage, feature.policy as PolicyType);

    if (policyResult.isBlocked) {
      this.logEvent({
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        user,
        orgId,
        featureKey,
        category: 'POLICY',
        action: 'EXECUTION_BLOCKED',
        description: `Blocked execution of ${feature.name} due to limit.`,
        status: 'BLOCKED',
        metadata: { limit: feature.limit, usage: currentUsage }
      });
      this.notify();
      return { success: false, message: 'Usage limit reached. Action blocked.', status: 'BLOCKED' };
    }

    // Increment usage
    if (!this.usage[orgId]) this.usage[orgId] = {};
    this.usage[orgId][featureKey] = currentUsage + 1;

    // Handle Overage / Warning
    const newStatus = policyResult.status;
    
    this.logEvent({
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      user,
      orgId,
      featureKey,
      category: 'USAGE',
      action: 'FEATURE_EXECUTED',
      description: `Executed ${feature.name}.`,
      status: newStatus === 'ACTIVE' ? 'SUCCESS' : newStatus as any,
      metadata: { limit: feature.limit, newUsage: currentUsage + 1 }
    });

    if (newStatus === 'OVERAGE') {
      this.calculateOverage(orgId);
    }

    this.notify();
    return { success: true, status: newStatus };
  }

  calculateOverage(orgId: string) {
    const effectiveFeatures = this.getEffectiveFeatures(orgId);
    const currentUsage = this.getOrgUsage(orgId);
    let totalOverage = 0;

    effectiveFeatures.forEach(f => {
      const usage = currentUsage[f.key] || 0;
      if (usage > f.limit) {
        totalOverage += (usage - f.limit);
      }
    });

    if (!this.billing[orgId]) {
      this.billing[orgId] = { orgId, overageAmount: 0, lastCalculated: '' };
    }
    
    this.billing[orgId].overageAmount = totalOverage * 0.05;
    this.billing[orgId].lastCalculated = new Date().toISOString();
  }

  logEvent(event: Omit<AuditLog, 'id'>) {
    const log: AuditLog = {
      ...event,
      id: Math.random().toString(36).substring(2, 15)
    };
    this.auditLogs.unshift(log);
    if (this.auditLogs.length > 1000) this.auditLogs.pop();
  }

  // --- Getters ---

  getPlans() { return this.plans; }
  getFeatures() { return this.features; }
  getOrganizations() { return [...this.organizations]; }
  getAuditLogs(orgId?: string) { 
    if (orgId) return this.auditLogs.filter(l => l.orgId === orgId);
    return [...this.auditLogs]; 
  }
  getBilling(orgId: string) { return this.billing[orgId]; }
  getFupThreshold() { return this.fupThreshold; }

  // --- Modifiers (Admin) ---

  updateFupThreshold(threshold: number) {
    this.fupThreshold = threshold;
    this.notify();
  }

  createOrganization(id: string, name: string, planId: string) {
    const newOrg: Organization = {
      id,
      name,
      email: `${id}@adamsbridge.com`,
      planId,
      overrides: {},
      addOns: []
    };
    this.organizations.push(newOrg);
    this.logEvent({
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      user: 'SUPER_ADMIN',
      orgId: id,
      category: 'ORGANIZATION',
      action: 'ORG_CREATED',
      description: `New organization ${name} created on ${planId} plan.`,
      status: 'SUCCESS',
      metadata: { planId }
    });
    this.notify();
  }

  updateOrgPlan(orgId: string, planId: string) {
    const org = this.organizations.find(o => o.id === orgId);
    if (org) {
      const oldPlan = org.planId;
      org.planId = planId;
      this.logEvent({
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        user: 'SUPER_ADMIN',
        orgId,
        category: 'CONTRACT',
        action: 'PLAN_CHANGED',
        description: `Plan migrated from ${oldPlan} to ${planId}`,
        status: 'SUCCESS',
        metadata: { oldPlan, newPlan: planId }
      });
      this.notify();
    }
  }

  updateOrgOverride(orgId: string, featureKey: string, field: 'limit' | 'sizeLimit', value: number) {
    const org = this.organizations.find(o => o.id === orgId);
    if (org) {
      if (!org.overrides[featureKey]) org.overrides[featureKey] = {};
      org.overrides[featureKey][field] = value;
      this.notify();
    }
  }

  updatePlanProperty(planId: string, property: keyof Plan, value: any) {
    const plan = this.plans.find(p => p.id === planId);
    if (plan) {
      (plan as any)[property] = value;
      this.notify();
    }
  }

  updatePlanFeatureProperty(planId: string, featureKey: string, property: keyof PlanFeatureConfig, value: any) {
    const plan = this.plans.find(p => p.id === planId);
    if (plan) {
      const feat = plan.features.find(f => f.featureKey === featureKey);
      if (feat) {
        (feat as any)[property] = value;
        this.notify();
      }
    }
  }

  updatePlanPolicy(planId: string, policy: PolicyType) {
    const plan = this.plans.find(p => p.id === planId);
    if (plan) {
      const oldPolicy = plan.policy;
      plan.policy = policy;
      this.logEvent({
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        user: 'SUPER_ADMIN',
        orgId: 'SYSTEM',
        category: 'POLICY',
        action: 'GLOBAL_POLICY_UPDATE',
        description: `Plan ${plan.name} policy restricted from ${oldPolicy} to ${policy}`,
        status: 'SUCCESS',
        metadata: { planId, oldPolicy, newPolicy: policy }
      });
      this.notify();
    }
  }

  updatePlanFeatureLimit(planId: string, featureKey: string, limit: number) {
    const plan = this.plans.find(p => p.id === planId);
    if (plan) {
      const feat = plan.features.find(f => f.featureKey === featureKey);
      if (feat) {
        feat.limit = limit;
        this.notify();
      }
    }
  }

  addPlan(plan: Plan) {
    this.plans.push(plan);
    this.notify();
  }

  deletePlan(planId: string) {
    this.plans = this.plans.filter(p => p.id !== planId);
    this.notify();
  }

}

export const systemService = new SystemService();
