'use client';

import { motion } from 'framer-motion';
import {
  Users,
  Shield,
  Settings,
  FileText,
  Bell,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DashboardHeader } from '@/components/dashboard-header';
import { formatCompactCurrency } from '@/lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const adminSidebarItems = [
  { label: 'Dashboard', icon: TrendingUp, href: '/admin/dashboard' },
  { label: 'Policy Management', icon: Shield, href: '/admin/policies' },
  { label: 'RBI Rules', icon: FileText, href: '/admin/rbi-rules' },
  { label: 'Consent Settings', icon: Settings, href: '/admin/consent' },
  { label: 'User Roles', icon: Users, href: '/admin/users' },
  { label: 'Audit Logs', icon: FileText, href: '/admin/audit' },
];

const platformMetrics = {
  totalUsers: 5432,
  activeMSMEs: 4256,
  activeOfficers: 142,
  applicationsToday: 89,
  approvalRate: 78,
  totalDisbursed: 2850000000,
  systemHealth: 'Operational',
  alertsCount: 3,
};

const userGrowth = [
  { month: 'Jan', msmes: 2800, officers: 95 },
  { month: 'Feb', msmes: 3100, officers: 102 },
  { month: 'Mar', msmes: 3400, officers: 115 },
  { month: 'Apr', msmes: 3700, officers: 125 },
  { month: 'May', msmes: 4000, officers: 135 },
  { month: 'Jun', msmes: 4256, officers: 142 },
];

const systemAlerts = [
  { type: 'warning', message: 'GST API latency increased by 15%', time: '10 mins ago' },
  { type: 'critical', message: 'Account Aggregator sync pending for 12 users', time: '1 hour ago' },
  { type: 'info', message: 'Scheduled maintenance at 2:00 AM IST', time: '3 hours ago' },
];

const recentPolicies = [
  { name: 'Credit Score Threshold Update', status: 'active', date: '2026-07-01' },
  { name: 'Interest Rate Revision Q2', status: 'active', date: '2026-06-15' },
  { name: 'New Industry Category Addition', status: 'draft', date: '2026-07-05' },
];

function AdminSidebar() {
  const pathname = '/admin/dashboard';

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100">
      <div className="flex items-center gap-2 h-16 px-4 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
          <span className="text-white font-bold text-sm">AD</span>
        </div>
        <div>
          <span className="font-semibold text-gray-900 text-sm">Admin Panel</span>
          <p className="text-xs text-gray-500">IDBI Sutra</p>
        </div>
      </div>
      <nav className="p-3 space-y-1">
        {adminSidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <DashboardHeader userName="Admin User" role="admin" />

      <main className="pl-64 pt-16">
        <div className="p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
            <p className="text-gray-600">Platform overview and system management</p>
          </motion.div>

          {/* Platform Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" />
                    <div>
                      <p className="text-sm text-white/80">System Status</p>
                      <p className="text-xl font-bold">{platformMetrics.systemHealth}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white/80">Total Platform Value</p>
                    <p className="text-xl font-bold">{formatCompactCurrency(platformMetrics.totalDisbursed)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-4 gap-4 mb-8"
          >
            {[
              { label: 'Total Users', value: platformMetrics.totalUsers, icon: Users, trend: '+12%' },
              { label: 'Active MSMEs', value: platformMetrics.activeMSMEs, icon: TrendingUp, trend: '+8%' },
              { label: 'Credit Officers', value: platformMetrics.activeOfficers, icon: Shield, trend: '+5%' },
              { label: 'Applications Today', value: platformMetrics.applicationsToday, icon: FileText, trend: '+15%' },
            ].map((metric) => (
              <Card key={metric.label}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{metric.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value.toLocaleString()}</p>
                      <p className="text-xs text-emerald-600 mt-1">{metric.trend} this month</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-gray-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* User Growth Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={userGrowth}>
                        <defs>
                          <linearGradient id="colorMsme" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0B7A65" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#0B7A65" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="msmes" stroke="#0B7A65" strokeWidth={2} fill="url(#colorMsme)" name="MSMEs" />
                        <Line type="monotone" dataKey="officers" stroke="#F58220" strokeWidth={2} dot={{ fill: '#F58220' }} name="Officers" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* System Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="col-span-4"
            >
              <Card className="border-amber-200 bg-amber-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-700">
                    <AlertTriangle className="w-5 h-5" />
                    System Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {systemAlerts.map((alert, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-lg ${
                          alert.type === 'critical'
                            ? 'bg-red-100'
                            : alert.type === 'warning'
                            ? 'bg-amber-100'
                            : 'bg-blue-100'
                        }`}
                      >
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Policies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="col-span-6"
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Policies</CardTitle>
                  <Button variant="outline" size="sm">View All</Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentPolicies.map((policy, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{policy.name}</p>
                          <p className="text-xs text-gray-500">{policy.date}</p>
                        </div>
                        <Badge className={policy.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}>
                          {policy.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="col-span-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Update Policies', icon: Shield, href: '/admin/policies' },
                      { label: 'Manage Users', icon: Users, href: '/admin/users' },
                      { label: 'Audit Logs', icon: FileText, href: '/admin/audit' },
                      { label: 'RBI Compliance', icon: Settings, href: '/admin/rbi-rules' },
                    ].map((action) => (
                      <Button key={action.label} variant="outline" className="h-16 flex flex-col gap-1">
                        <action.icon className="w-5 h-5" />
                        <span className="text-xs">{action.label}</span>
                      </Button>
                    ))}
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
