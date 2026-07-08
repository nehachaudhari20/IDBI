// Types for IDBI Sutra Platform

export type UserRole = 'msme' | 'credit_officer' | 'admin';

export type ApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected' | 'clarification_needed';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type LoanType = 'working_capital' | 'equipment' | 'term_loan';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  businessName?: string;
  phone?: string;
  createdAt: Date;
}

export interface Business {
  id: string;
  name: string;
  gstin: string;
  industry: string;
  location: string;
  yearsInOperation: number;
  employees: number;
  annualRevenue: number;
}

export interface FinancialHealth {
  overall: number;
  cashflowStability: number;
  gstCompliance: number;
  revenueGrowth: number;
  businessStability: number;
  payrollStability: number;
  riskScore: number;
  lastUpdated: Date;
}

export interface FinancialIdentity {
  id: string;
  businessId: string;
  health: FinancialHealth;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  riskIndicators: RiskIndicator[];
  timeline: TimelineEvent[];
  createdAt: Date;
}

export interface RiskIndicator {
  name: string;
  level: RiskLevel;
  description: string;
  impact: string;
}

export interface TimelineEvent {
  date: Date;
  event: string;
  type: 'positive' | 'negative' | 'neutral';
  details?: string;
}

export interface LoanApplication {
  id: string;
  businessId: string;
  type: LoanType;
  requestedAmount: number;
  suggestedAmount?: number;
  tenure: number;
  interestRate: number;
  emi: number;
  status: ApplicationStatus;
  createdAt: Date;
  updatedAt: Date;
  reviewNotes?: string;
}

export interface CoachRecommendation {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  estimatedImprovement: number;
  category: 'compliance' | 'financial' | 'operational';
  status: 'pending' | 'in_progress' | 'completed';
}

export interface PortfolioMetrics {
  totalApplications: number;
  pendingReview: number;
  approvedToday: number;
  averageRiskScore: number;
  approvalRate: number;
  totalPortfolioValue: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'critical' | 'info' | 'opportunity';
  title: string;
  description: string;
  businessId?: string;
  businessName?: string;
  createdAt: Date;
  isRead: boolean;
}
