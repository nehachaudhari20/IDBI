'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Shield,
  FileCheck,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Download,
  Share2,
  FileText,
  Database,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { CreditOfficerSidebar } from '@/components/credit-officer-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { HealthScoreGauge, MiniScoreRing } from '@/components/health-score-gauge';
import Link from 'next/link';
import { formatCompactCurrency, formatCurrency, formatDate, formatRelativeDate, cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const applicantData = {
  id: 'APL-2026-001',
  businessName: 'TechParts Manufacturing Pvt Ltd',
  gstin: '22AAAAA0000A1Z5',
  industry: 'Manufacturing',
  location: 'Pune, Maharashtra',
  yearsInOperation: 8,
  employees: 45,
  appliedAmount: 2500000,
  loanType: 'Working Capital Loan',
  appliedDate: '2026-07-05',
  healthScore: 78,
  riskLevel: 'low',
  recommendation: 'Approve',
  scores: {
    cashflow: 82,
    growth: 74,
    liquidity: 68,
    compliance: 95,
    stability: 70,
    payroll: 88,
  },
  strengths: [
    'Excellent GST compliance with 95% filing consistency',
    'Strong revenue growth of 18% YoY',
    'Stable employee retention with EPFO consistency',
    'Good cash flow management with predictable patterns',
  ],
  flags: [
    { type: 'warning', text: 'Working capital ratio below optimal at 1.2' },
    { type: 'info', text: 'Seasonal revenue fluctuation observed' },
  ],
  evidence: {
    gst: { status: 'verified', lastSync: '2026-07-08', score: 95 },
    banking: { status: 'verified', lastSync: '2026-07-08', score: 82 },
    upi: { status: 'verified', lastSync: '2026-07-07', score: 78 },
    epfo: { status: 'verified', lastSync: '2026-07-08', score: 88 },
    aa: { status: 'pending', lastSync: '-', score: null },
  },
  revenueData: [
    { month: 'Jan', revenue: 32, average: 35 },
    { month: 'Feb', revenue: 41, average: 35 },
    { month: 'Mar', revenue: 38, average: 35 },
    { month: 'Apr', revenue: 45, average: 35 },
    { month: 'May', revenue: 52, average: 35 },
    { month: 'Jun', revenue: 49, average: 35 },
  ],
  timeline: [
    { date: '2026-07-05', event: 'Application Submitted', type: 'info' },
    { date: '2026-07-06', event: 'Financial Identity Generated', type: 'success' },
    { date: '2026-07-07', event: 'GST Data Synced', type: 'success' },
    { date: '2026-07-08', event: 'Banking Data Verified', type: 'success' },
  ],
  explanation: [
    { factor: 'GST Compliance', weight: 25, value: 95, impact: 'positive' },
    { factor: 'Cash Flow Stability', weight: 20, value: 82, impact: 'positive' },
    { factor: 'Revenue Growth', weight: 20, value: 74, impact: 'positive' },
    { factor: 'Working Capital', weight: 15, value: 68, impact: 'negative' },
    { factor: 'Business Stability', weight: 15, value: 70, impact: 'neutral' },
    { factor: 'Payroll Consistency', weight: 5, value: 88, impact: 'positive' },
  ],
};

export default function ApplicantWorkspace({ params }: { params: { id: string } }) {
  const [action, setAction] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <CreditOfficerSidebar officerName="Vikram Singh" />
      <DashboardHeader userName="Vikram Singh" role="credit_officer" />

      <main className="pl-64 pt-16">
        <div className="p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-4">
              <Link href="/officer/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-gray-900">{applicantData.businessName}</h1>
                  <Badge className={cn(
                    applicantData.riskLevel === 'low'
                      ? 'bg-emerald-100 text-emerald-700'
                      : applicantData.riskLevel === 'medium'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-red-100 text-red-700'
                  )}>
                    {applicantData.riskLevel.charAt(0).toUpperCase() + applicantData.riskLevel.slice(1)} Risk
                  </Badge>
                </div>
                <p className="text-gray-600 mt-1">
                  Application ID: {applicantData.id} • Applied {formatRelativeDate(applicantData.appliedDate)}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </motion.div>

          {/* Top Summary Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-5 gap-4 mb-6"
          >
            {[
              { label: 'Applied Amount', value: formatCompactCurrency(applicantData.appliedAmount), icon: Building2 },
              { label: 'Loan Type', value: applicantData.loanType.split(' ')[0], icon: FileText },
              { label: 'Industry', value: applicantData.industry, icon: Building2 },
              { label: 'Years Active', value: `${applicantData.yearsInOperation} yrs`, icon: Clock },
              { label: 'Employees', value: applicantData.employees.toString(), icon: TrendingUp },
            ].map((item) => (
              <Card key={item.label}>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{item.label}</p>
                      <p className="font-semibold text-gray-900">{item.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="col-span-8 space-y-6">
              {/* Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Tabs defaultValue="identity" className="w-full">
                  <TabsList className="w-full justify-start bg-gray-100 rounded-lg p-1">
                    <TabsTrigger value="identity">Financial Identity</TabsTrigger>
                    <TabsTrigger value="evidence">Evidence</TabsTrigger>
                    <TabsTrigger value="behavior">Behavior</TabsTrigger>
                    <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  </TabsList>

                  <TabsContent value="identity" className="mt-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="grid grid-cols-3 gap-6">
                          {/* Health Score */}
                          <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                            <HealthScoreGauge score={applicantData.healthScore} size="lg" />
                            <p className="text-sm text-gray-600 mt-4">Overall Health</p>
                          </div>

                          {/* Score Breakdown */}
                          <div className="col-span-2 grid grid-cols-3 gap-4">
                            {Object.entries(applicantData.scores).map(([key, value]) => (
                              <div key={key} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600 capitalize">{key}</span>
                                  <span className="font-semibold">{value}%</span>
                                </div>
                                <Progress value={value} className="h-2" />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Strengths & Flags */}
                        <div className="mt-6 grid grid-cols-2 gap-4">
                          <div className="p-4 bg-emerald-50 rounded-xl">
                            <h4 className="font-semibold text-emerald-800 mb-2 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4" />
                              Strengths
                            </h4>
                            <ul className="space-y-2">
                              {applicantData.strengths.map((s, i) => (
                                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                                  <CheckCircle className="w-3 h-3 text-emerald-600 mt-1 flex-shrink-0" />
                                  {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-4 bg-amber-50 rounded-xl">
                            <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4" />
                              Attention Points
                            </h4>
                            <ul className="space-y-2">
                              {applicantData.flags.map((f, i) => (
                                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                                  {f.type === 'warning' ? (
                                    <AlertCircle className="w-3 h-3 text-amber-600 mt-1 flex-shrink-0" />
                                  ) : (
                                    <FileText className="w-3 h-3 text-blue-600 mt-1 flex-shrink-0" />
                                  )}
                                  {f.text}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="evidence" className="mt-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(applicantData.evidence).map(([key, data]) => (
                            <div key={key} className="p-4 border rounded-xl">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                  <Database className="w-5 h-5 text-gray-500" />
                                  <span className="font-medium capitalize">{key.toUpperCase()}</span>
                                </div>
                                {data.status === 'verified' ? (
                                  <Badge className="bg-emerald-100 text-emerald-700">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                ) : (
                                  <Badge className="bg-amber-100 text-amber-700">
                                    <Clock className="w-3 h-3 mr-1" />
                                    Pending
                                  </Badge>
                                )}
                              </div>
                              {data.score !== null && (
                                <div className="text-2xl font-bold text-idbi-primary">{data.score}%</div>
                              )}
                              <p className="text-xs text-gray-500 mt-1">Last Sync: {data.lastSync}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="behavior" className="mt-4">
                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="font-semibold mb-4">Revenue Trend (Last 6 Months)</h4>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={applicantData.revenueData}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="month" />
                              <YAxis />
                              <Tooltip formatter={(value: number) => formatCompactCurrency(value * 100000)} />
                              <Bar dataKey="revenue" fill="#0B7A65" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="timeline" className="mt-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          {applicantData.timeline.map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                              <div className={`w-3 h-3 rounded-full mt-1 ${
                                item.type === 'success' ? 'bg-emerald-500' : 'bg-idbi-primary'
                              }`} />
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">{item.event}</p>
                                <p className="text-sm text-gray-500">{formatDate(item.date)}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </motion.div>

              {/* Risk Explanation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-idbi-primary" />
                      AI Risk Explanation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {applicantData.explanation.map((item) => (
                        <div key={item.factor} className="flex items-center gap-4">
                          <div className="w-32">
                            <p className="text-sm text-gray-600">{item.factor}</p>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Progress value={item.value} className="h-3 flex-1" />
                              <span className="text-sm font-medium w-10">{item.value}%</span>
                            </div>
                          </div>
                          <div className="w-16 text-right">
                            <Badge variant="outline" className={
                              item.impact === 'positive'
                                ? 'border-emerald-200 text-emerald-700'
                                : item.impact === 'negative'
                                ? 'border-red-200 text-red-700'
                                : 'border-gray-200 text-gray-600'
                            }>
                              {item.weight}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right Column - Decision Panel */}
            <div className="col-span-4 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Loan Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* AI Recommendation */}
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-emerald-600" />
                        <span className="font-semibold text-emerald-800">AI Recommendation: Approve</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Strong financial identity with excellent compliance record. Low risk profile with healthy growth trajectory.
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <Button
                        className={cn(
                          "w-full",
                          action === 'approve'
                            ? 'bg-idbi-primary'
                            : 'bg-emerald-600 hover:bg-emerald-700'
                        )}
                        onClick={() => setAction('approve')}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full",
                          action === 'reject' && "border-red-500 text-red-600 bg-red-50"
                        )}
                        onClick={() => setAction('reject')}
                      >
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full",
                          action === 'clarify' && "border-amber-500 text-amber-600 bg-amber-50"
                        )}
                        onClick={() => setAction('clarify')}
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Request Clarification
                      </Button>
                    </div>

                    {/* Notes */}
                    <div className="mt-6">
                      <label className="text-sm font-medium text-gray-700 mb-2 block">Decision Notes</label>
                      <Textarea
                        placeholder="Add notes for your decision..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="min-h-24"
                      />
                    </div>

                    {/* Submit */}
                    <Button
                      className="w-full mt-4 bg-idbi-secondary hover:bg-idbi-secondary-dark"
                      disabled={!action}
                    >
                      Submit Decision
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
