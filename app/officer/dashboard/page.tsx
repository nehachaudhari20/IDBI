'use client';

import { motion } from 'framer-motion';
import {
  FileCheck,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Users,
  ArrowRight,
  Eye,
  MoreHorizontal,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CreditOfficerSidebar } from '@/components/credit-officer-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { formatCompactCurrency, formatDate, getStatusBadge, getRiskBadge } from '@/lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const metrics = {
  pendingApplications: 24,
  todayDecisions: 8,
  averageRisk: 'Medium',
  approvalRate: 72,
  portfolioValue: 125000000,
  totalApplications: 156,
};

const trendData = [
  { month: 'Jan', applications: 45, approved: 32 },
  { month: 'Feb', applications: 52, approved: 38 },
  { month: 'Mar', applications: 48, approved: 35 },
  { month: 'Apr', applications: 61, approved: 45 },
  { month: 'May', applications: 55, approved: 41 },
  { month: 'Jun', applications: 58, approved: 42 },
];

const riskDistribution = [
  { name: 'Low Risk', value: 45, color: '#10b981' },
  { name: 'Medium Risk', value: 35, color: '#f59e0b' },
  { name: 'High Risk', value: 20, color: '#ef4444' },
];

const applications = [
  {
    id: 'APL-2026-001',
    businessName: 'TechParts Manufacturing Pvt Ltd',
    industry: 'Manufacturing',
    healthScore: 78,
    riskLevel: 'low',
    amount: 2500000,
    recommended: 'Approve',
    status: 'pending',
    appliedDate: '2026-07-05',
  },
  {
    id: 'APL-2026-002',
    businessName: 'FreshDeal Logistics',
    industry: 'Logistics',
    healthScore: 65,
    riskLevel: 'medium',
    amount: 4000000,
    recommended: 'Review',
    status: 'under_review',
    appliedDate: '2026-07-04',
  },
  {
    id: 'APL-2026-003',
    businessName: 'Gujarat Textiles Co.',
    industry: 'Textiles',
    healthScore: 82,
    riskLevel: 'low',
    amount: 8000000,
    recommended: 'Approve',
    status: 'pending',
    appliedDate: '2026-07-03',
  },
  {
    id: 'APL-2026-004',
    businessName: 'Spice Route Trading',
    industry: 'Trading',
    healthScore: 45,
    riskLevel: 'high',
    amount: 1500000,
    recommended: 'Reject',
    status: 'pending',
    appliedDate: '2026-07-02',
  },
  {
    id: 'APL-2026-005',
    businessName: 'CloudSoft Technologies',
    industry: 'IT Services',
    healthScore: 88,
    riskLevel: 'low',
    amount: 12000000,
    recommended: 'Approve',
    status: 'approved',
    appliedDate: '2026-07-01',
  },
];

export default function CreditOfficerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <CreditOfficerSidebar officerName="Vikram Singh" />
      <DashboardHeader userName="Vikram Singh" role="credit_officer" notificationCount={7} />

      <main className="pl-64 pt-16">
        <div className="p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Underwriting Dashboard</h1>
            <p className="text-gray-600">Manage credit applications and portfolio</p>
          </motion.div>

          {/* Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-4 gap-4 mb-8"
          >
            {[
              { label: 'Pending Applications', value: metrics.pendingApplications, icon: FileCheck, color: 'idbi-secondary' },
              { label: "Today's Decisions", value: metrics.todayDecisions, icon: CheckCircle, color: 'emerald' },
              { label: 'Average Risk', value: metrics.averageRisk, icon: AlertTriangle, color: 'amber' },
              { label: 'Approval Rate', value: `${metrics.approvalRate}%`, icon: TrendingUp, color: 'idbi-primary' },
            ].map((metric) => (
              <Card key={metric.label}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{metric.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-${metric.color}/10 flex items-center justify-center`}>
                      <metric.icon className={`w-6 h-6 text-${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Applications Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Applications</CardTitle>
                  <Link href="/officer/applications">
                    <Button variant="outline" size="sm">
                      View All
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Business Name</TableHead>
                        <TableHead>Health</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Recommendation</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.slice(0, 5).map((app) => (
                        <TableRow key={app.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium text-gray-900">{app.businessName}</p>
                              <p className="text-xs text-gray-500">{app.industry}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                                  app.healthScore >= 80
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : app.healthScore >= 60
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {app.healthScore}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getRiskBadge(app.riskLevel).variant}>
                              {getRiskBadge(app.riskLevel).label}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCompactCurrency(app.amount)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                app.recommended === 'Approve'
                                  ? 'border-emerald-200 text-emerald-700'
                                  : app.recommended === 'Reject'
                                  ? 'border-red-200 text-red-700'
                                  : 'border-amber-200 text-amber-700'
                              }
                            >
                              {app.recommended}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Link href={`/officer/workspace/${app.id}`}>
                              <Button size="sm" variant="ghost">
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Side Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-4 space-y-6"
            >
              {/* Portfolio Value */}
              <Card className="bg-gradient-to-br from-idbi-secondary to-idbi-secondary-dark text-white">
                <CardContent className="pt-6">
                  <p className="text-sm text-white/70">Total Portfolio Value</p>
                  <p className="text-3xl font-bold mt-2">{formatCompactCurrency(metrics.portfolioValue)}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-white/80">
                    <TrendingUp className="w-4 h-4" />
                    <span>12% from last month</span>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Risk Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={riskDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {riskDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-2">
                    {riskDistribution.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-gray-600">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Application Trend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="col-span-12"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Application Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0B7A65" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#0B7A65" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="applications"
                          stroke="#0B7A65"
                          strokeWidth={2}
                          fill="url(#colorApplications)"
                          name="Applications"
                        />
                        <Area
                          type="monotone"
                          dataKey="approved"
                          stroke="#10b981"
                          strokeWidth={2}
                          fill="url(#colorApproved)"
                          name="Approved"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
