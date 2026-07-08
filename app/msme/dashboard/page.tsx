'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Shield,
  CreditCard,
  FileCheck,
  ArrowRight,
  Sparkles,
  Calendar,
  Building2,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { formatCompactCurrency, formatPercentage } from '@/lib/utils';
import { HealthScoreGauge } from '@/components/health-score-gauge';
import Link from 'next/link';

const dashboardData = {
  businessName: 'TechParts Manufacturing Pvt Ltd',
  health: {
    overall: 78,
    cashflowStability: 82,
    gstCompliance: 95,
    revenueGrowth: 74,
    businessStability: 70,
    payrollStability: 88,
    riskScore: 22,
  },
  monthlyRevenue: [
    { month: 'Jan', revenue: 3200000 },
    { month: 'Feb', revenue: 4100000 },
    { month: 'Mar', revenue: 3800000 },
    { month: 'Apr', revenue: 4500000 },
    { month: 'May', revenue: 5200000 },
    { month: 'Jun', revenue: 4900000 },
  ],
  insights: [
    {
      type: 'positive',
      title: 'GST Compliance Excellent',
      description: 'Maintained 95%+ filing consistency for 6 months',
    },
    {
      type: 'warning',
      title: 'Working Capital Ratio Dropping',
      description: 'Current ratio reduced to 1.2 from 1.5 last month',
    },
    {
      type: 'positive',
      title: 'Revenue Growing Steady',
      description: '18% YoY growth observed in last quarter',
    },
  ],
  timeline: [
    { date: 'Today', event: 'Financial Health Score Updated', type: 'info' },
    { date: '2 days ago', event: 'GST Filing Completed for June', type: 'positive' },
    { date: '1 week ago', event: 'Bank Statement Auto-synced', type: 'info' },
    { date: '2 weeks ago', event: 'Pre-approved Offer: ₹50 Lakhs', type: 'positive' },
  ],
};

export default function MSMEDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MSMESidebar businessName={dashboardData.businessName} />
      <DashboardHeader userName="Rahul Kumar" role="msme" notificationCount={3} />

      <main className="pl-64 pt-16">
        <div className="p-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              Welcome back, Rahul
            </h1>
            <p className="text-gray-600">{dashboardData.businessName}</p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-4 mb-8"
          >
            <Link href="/msme/health-card">
              <Button className="bg-idbi-primary hover:bg-idbi-primary-dark">
                <CreditCard className="w-4 h-4 mr-2" />
                View Health Card
              </Button>
            </Link>
            <Link href="/msme/apply-loan">
              <Button variant="outline" className="border-idbi-primary text-idbi-primary hover:bg-idbi-primary/5">
                <FileCheck className="w-4 h-4 mr-2" />
                Apply Loan
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Main Health Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Financial Health Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center pt-4">
                  <HealthScoreGauge score={dashboardData.health.overall} size="lg" />
                  <div className="mt-6 w-full space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Last Updated</span>
                      <span className="font-medium">Today, 10:30 AM</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Trend</span>
                      <span className="font-medium text-emerald-600 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +3 from last month
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Health Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-8"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Health Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Cashflow Stability', value: dashboardData.health.cashflowStability },
                      { label: 'GST Compliance', value: dashboardData.health.gstCompliance },
                      { label: 'Revenue Growth', value: dashboardData.health.revenueGrowth },
                      { label: 'Business Stability', value: dashboardData.health.businessStability },
                      { label: 'Payroll Stability', value: dashboardData.health.payrollStability },
                      { label: 'Risk Score', value: 100 - dashboardData.health.riskScore, isRisk: true },
                    ].map((item) => (
                      <div key={item.label} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.label}</span>
                          <span className={`font-semibold ${item.isRisk ? 'text-emerald-600' : 'text-idbi-primary'}`}>
                            {item.value}%
                          </span>
                        </div>
                        <Progress
                          value={item.value}
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Monthly Revenue Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base font-semibold">Monthly Revenue</CardTitle>
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +18% YoY
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-end gap-4">
                    {dashboardData.monthlyRevenue.map((item, i) => {
                      const maxRevenue = Math.max(...dashboardData.monthlyRevenue.map(d => d.revenue));
                      const height = (item.revenue / maxRevenue) * 100;
                      return (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full flex flex-col items-center">
                            <div
                              className="w-full max-w-16 bg-gradient-to-t from-idbi-primary to-idbi-primary/70 rounded-t-lg transition-all hover:from-idbi-primary hover:to-idbi-primary"
                              style={{ height: `${height * 1.6}px` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-idbi-secondary" />
                    AI Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dashboardData.insights.map((insight, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg ${
                        insight.type === 'positive'
                          ? 'bg-emerald-50 border border-emerald-100'
                          : 'bg-amber-50 border border-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {insight.type === 'positive' ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-900">{insight.title}</p>
                          <p className="text-xs text-gray-600 mt-0.5">{insight.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Activity Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="col-span-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData.timeline.map((item, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          item.type === 'positive' ? 'bg-emerald-500' : 'bg-idbi-primary'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{item.event}</p>
                          <p className="text-xs text-gray-500">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Loan Readiness */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="col-span-6"
            >
              <Card className="bg-gradient-to-br from-idbi-primary to-idbi-primary-dark text-white">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/70 mb-1">Loan Readiness</p>
                      <p className="text-3xl font-bold">Ready to Apply</p>
                      <p className="text-sm text-white/80 mt-2">
                        Pre-approved up to <span className="font-semibold">₹50 Lakhs</span>
                      </p>
                    </div>
                    <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
                      <span className="text-2xl font-bold">92%</span>
                    </div>
                  </div>
                  <Link href="/msme/apply-loan">
                    <Button className="w-full mt-4 bg-white text-idbi-primary hover:bg-white/90">
                      Apply Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
