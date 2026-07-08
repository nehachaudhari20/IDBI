'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Eye,
  AlertTriangle,
  TrendingUp,
  Building2,
  RefreshCw,
  CheckCircle,
  Clock,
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
import { CreditOfficerSidebar } from '@/components/credit-officer-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { formatCompactCurrency, formatDate, getHealthColor, getRiskBadge } from '@/lib/utils';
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
  BarChart,
  Bar,
} from 'recharts';

const portfolioData = {
  metrics: {
    totalBusinesses: 156,
    healthyPercentage: 78,
    atRiskCount: 12,
    totalPortfolio: 125000000,
    avgHealth: 74,
    activeAlerts: 8,
  },
  healthDistribution: [
    { name: 'Excellent', value: 45, color: '#10b981' },
    { name: 'Good', value: 65, color: '#22c55e' },
    { name: 'Fair', value: 34, color: '#f59e0b' },
    { name: 'At Risk', value: 12, color: '#ef4444' },
  ],
  industryBreakdown: [
    { industry: 'Manufacturing', count: 45, value: 45 },
    { industry: 'Trading', count: 38, value: 30 },
    { industry: 'Services', count: 32, value: 15 },
    { industry: 'Retail', count: 25, value: 7 },
    { industry: 'Technology', count: 16, value: 3 },
  ],
  regionalBreakdown: [
    { region: 'Maharashtra', count: 42, value: 35 },
    { region: 'Gujarat', count: 38, value: 25 },
    { region: 'Karnataka', count: 28, value: 18 },
    { region: 'Tamil Nadu', count: 25, value: 12 },
    { region: 'Others', count: 23, value: 10 },
  ],
  healthTrend: [
    { month: 'Jan', avgHealth: 70 },
    { month: 'Feb', avgHealth: 71 },
    { month: 'Mar', avgHealth: 73 },
    { month: 'Apr', avgHealth: 72 },
    { month: 'May', avgHealth: 74 },
    { month: 'Jun', avgHealth: 76 },
  ],
  liveAlerts: [
    {
      id: 'ALT-001',
      businessName: 'Spice Route Trading',
      type: 'critical',
      message: 'GST filing delayed by 15 days',
      healthScore: 45,
      date: '2026-07-08',
    },
    {
      id: 'ALT-002',
      businessName: 'QuickDeliver Logistics',
      type: 'warning',
      message: 'Cash flow dropped below threshold',
      healthScore: 58,
      date: '2026-07-07',
    },
    {
      id: 'ALT-003',
      businessName: 'Metro Furnishings',
      type: 'warning',
      message: 'EPFO payment inconsistency detected',
      healthScore: 62,
      date: '2026-07-05',
    },
  ],
  renewalOpportunities: [
    {
      businessName: 'CloudSoft Technologies',
      currentLimit: 8000000,
      suggestedLimit: 12000000,
      healthScore: 88,
      maturityDate: '2026-08-15',
    },
    {
      businessName: 'FreshDeal Logistics',
      currentLimit: 5000000,
      suggestedLimit: 6500000,
      healthScore: 76,
      maturityDate: '2026-09-01',
    },
  ],
  recentEvents: [
    { date: '2026-07-08', event: 'Health score updated for 24 businesses', type: 'info' },
    { date: '2026-07-07', event: '3 businesses moved to At Risk', type: 'warning' },
    { date: '2026-07-06', event: '8 new data syncs completed', type: 'info' },
    { date: '2026-07-05', event: '2 businesses improved to Good', type: 'positive' },
  ],
};

export default function PortfolioMonitoringPage() {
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
            className="flex items-center justify-between mb-8"
          >
            <div className="flex items-center gap-4">
              <Link href="/officer/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Portfolio Monitoring</h1>
                <p className="text-gray-600">Real-time monitoring and early warning system</p>
              </div>
            </div>
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-5 gap-4 mb-8"
          >
            {[
              { label: 'Total Businesses', value: portfolioData.metrics.totalBusinesses, icon: Building2, color: 'idbi-primary' },
              { label: 'Healthy', value: `${portfolioData.metrics.healthyPercentage}%`, icon: CheckCircle, color: 'emerald' },
              { label: 'At Risk', value: portfolioData.metrics.atRiskCount, icon: AlertTriangle, color: 'amber' },
              { label: 'Portfolio Value', value: formatCompactCurrency(portfolioData.metrics.totalPortfolio), icon: TrendingUp, color: 'idbi-secondary' },
              { label: 'Active Alerts', value: portfolioData.metrics.activeAlerts, icon: Eye, color: 'red' },
            ].map((metric) => (
              <Card key={metric.label}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-${metric.color}/10 flex items-center justify-center`}>
                      <metric.icon className={`w-5 h-5 text-${metric.color}`} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{metric.label}</p>
                      <p className="text-xl font-bold text-gray-900">{metric.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="col-span-8 space-y-6">
              {/* Health Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Health Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex">
                      <div className="w-1/2">
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={portfolioData.healthDistribution}
                              cx="50%"
                              cy="50%"
                              innerRadius={50}
                              outerRadius={80}
                              dataKey="value"
                            >
                              {portfolioData.healthDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="w-1/2 flex flex-col justify-center">
                        {portfolioData.healthDistribution.map((item) => (
                          <div key={item.name} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-sm text-gray-600">{item.name}</span>
                            </div>
                            <span className="font-medium">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Industry & Regional Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 gap-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Industry Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={portfolioData.industryBreakdown} layout="vertical">
                          <XAxis type="number" />
                          <YAxis type="category" dataKey="industry" width={80} tick={{ fontSize: 11 }} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#0B7A65" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Regional Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={portfolioData.regionalBreakdown} layout="vertical">
                          <XAxis type="number" />
                          <YAxis type="category" dataKey="region" width={80} tick={{ fontSize: 11 }} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#F58220" radius={[0, 4, 4, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Health Trend */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Health Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={portfolioData.healthTrend}>
                          <defs>
                            <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0B7A65" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#0B7A65" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis domain={[60, 100]} />
                          <Tooltip />
                          <Area type="monotone" dataKey="avgHealth" stroke="#0B7A65" strokeWidth={2} fill="url(#colorHealth)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="col-span-4 space-y-6">
              {/* Live Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="border-red-200 bg-red-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-5 h-5" />
                      Live Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {portfolioData.liveAlerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={`p-3 rounded-lg ${
                            alert.type === 'critical' ? 'bg-red-100' : 'bg-amber-100'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-sm">{alert.businessName}</p>
                              <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                            </div>
                            <Badge className={alert.type === 'critical' ? 'bg-red-200 text-red-800' : 'bg-amber-200 text-amber-800'}>
                              {alert.type}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">Health: {alert.healthScore}</span>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Renewal Opportunities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="border-emerald-200 bg-emerald-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-emerald-700">
                      <TrendingUp className="w-5 h-5" />
                      Renewal Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {portfolioData.renewalOpportunities.map((opp) => (
                        <div key={opp.businessName} className="p-3 bg-white rounded-lg">
                          <p className="font-medium text-sm">{opp.businessName}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div>
                              <p className="text-xs text-gray-500">Current</p>
                              <p className="font-medium">{formatCompactCurrency(opp.currentLimit)}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500">Suggested</p>
                              <p className="font-medium text-emerald-600">{formatCompactCurrency(opp.suggestedLimit)}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                            <span>Health: {opp.healthScore}</span>
                            <span>Maturity: {formatDate(opp.maturityDate)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Events</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {portfolioData.recentEvents.map((event, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className={`w-2 h-2 rounded-full mt-1.5 ${
                              event.type === 'warning'
                                ? 'bg-amber-500'
                                : event.type === 'positive'
                                ? 'bg-emerald-500'
                                : 'bg-idbi-primary'
                            }`}
                          />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{event.event}</p>
                            <p className="text-xs text-gray-500">{formatDate(event.date)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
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
