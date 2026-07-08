'use client';

import { motion } from 'framer-motion';
import {
  Download,
  Share2,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  ArrowLeft,
  Calendar,
  Building2,
  Shield,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { HealthScoreGauge, MiniScoreRing } from '@/components/health-score-gauge';
import Link from 'next/link';

const healthData = {
  businessName: 'TechParts Manufacturing Pvt Ltd',
  gstin: '22AAAAA0000A1Z5',
  industry: 'Manufacturing',
  yearsInOperation: 8,
  healthScore: 78,
  lastUpdated: '10 July 2026',
  scores: {
    cashflow: { value: 82, trend: 'up', change: '+5' },
    growth: { value: 74, trend: 'up', change: '+8' },
    liquidity: { value: 68, trend: 'down', change: '-3' },
    compliance: { value: 95, trend: 'stable', change: '0' },
    stability: { value: 70, trend: 'up', change: '+2' },
    workingCapital: { value: 65, trend: 'up', change: '+4' },
  },
  strengths: [
    'Excellent GST compliance with 95% filing consistency',
    'Strong revenue growth trajectory of 18% YoY',
    'Stable employee retention with EPFO consistency',
    'Good cash flow management with predictable patterns',
  ],
  weaknesses: [
    'Working capital ratio below optimal at 1.2',
    'Payment delays from key customers averaging 15 days',
    'Seasonal revenue fluctuation impacting predictability',
  ],
  recommendations: [
    { priority: 'high', text: 'Improve working capital ratio to 1.5+ by accelerating receivables' },
    { priority: 'medium', text: 'Diversify customer base to reduce concentration risk' },
    { priority: 'low', text: 'Consider credit insurance for large accounts' },
  ],
  riskIndicators: [
    { level: 'low', text: 'GST compliance risk' },
    { level: 'medium', text: 'Working capital stress' },
    { level: 'low', text: 'Revenue volatility' },
  ],
  timeline: [
    { date: 'Jan 2026', event: 'GST Filing On-time', type: 'positive' },
    { date: 'Feb 2026', event: 'Revenue Grew 20%', type: 'positive' },
    { date: 'Mar 2026', event: 'Working Capital Dropped', type: 'negative' },
    { date: 'Apr 2026', event: 'New Client Acquired', type: 'positive' },
    { date: 'May 2026', event: 'GST Filing On-time', type: 'positive' },
    { date: 'Jun 2026', event: 'EPFO Payment Consistent', type: 'positive' },
  ],
};

export default function FinancialHealthCardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MSMESidebar />
      <DashboardHeader userName="Rahul Kumar" role="msme" notificationCount={3} />

      <main className="pl-64 pt-16">
        <div className="p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div className="flex items-center gap-4">
              <Link href="/msme/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Financial Health Card</h1>
                <p className="text-gray-600">Your comprehensive business health assessment</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button className="bg-idbi-primary hover:bg-idbi-primary-dark">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </motion.div>

          {/* Business Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card className="bg-gradient-to-r from-idbi-primary to-idbi-primary-dark text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Building2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{healthData.businessName}</h2>
                      <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
                        <span>GSTIN: {healthData.gstin}</span>
                        <span>•</span>
                        <span>{healthData.industry}</span>
                        <span>•</span>
                        <span>{healthData.yearsInOperation} years in operation</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-sm text-white/70">
                      <Calendar className="w-4 h-4" />
                      Last Updated: {healthData.lastUpdated}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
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
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-idbi-primary" />
                    Overall Health Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center pt-8">
                  <HealthScoreGauge score={healthData.healthScore} size="lg" />
                  <p className="text-center text-sm text-gray-500 mt-6">
                    Your business is in <span className="font-semibold text-emerald-600">good health</span> with strong compliance and growth metrics.
                  </p>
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
                  <CardTitle>Health Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6">
                    {Object.entries(healthData.scores).map(([key, data]) => (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-gray-900">{data.value}</span>
                            {data.trend === 'up' && <TrendingUp className="w-3 h-3 text-emerald-500" />}
                            {data.trend === 'down' && <TrendingDown className="w-3 h-3 text-red-500" />}
                            {data.trend === 'stable' && <Minus className="w-3 h-3 text-gray-400" />}
                          </div>
                        </div>
                        <Progress value={data.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle className="w-5 h-5" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {healthData.strengths.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Weaknesses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-700">
                    <AlertTriangle className="w-5 h-5" />
                    Areas to Improve
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {healthData.weaknesses.map((weakness, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Risk Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-700">
                    <AlertCircle className="w-5 h-5" />
                    Risk Indicators
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {healthData.riskIndicators.map((risk, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{risk.text}</span>
                        <Badge
                          variant="outline"
                          className={
                            risk.level === 'low'
                              ? 'border-emerald-200 text-emerald-700 bg-emerald-50'
                              : risk.level === 'medium'
                              ? 'border-amber-200 text-amber-700 bg-amber-50'
                              : 'border-red-200 text-red-700 bg-red-50'
                          }
                        >
                          {risk.level.charAt(0).toUpperCase() + risk.level.slice(1)} Risk
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="col-span-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {healthData.recommendations.map((rec, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-lg ${
                          rec.priority === 'high'
                            ? 'bg-red-50 border border-red-100'
                            : rec.priority === 'medium'
                            ? 'bg-amber-50 border border-amber-100'
                            : 'bg-gray-50 border border-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Badge
                            variant="outline"
                            className={
                              rec.priority === 'high'
                                ? 'border-red-200 text-red-700'
                                : rec.priority === 'medium'
                                ? 'border-amber-200 text-amber-700'
                                : 'border-gray-200 text-gray-600'
                            }
                          >
                            {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-700">{rec.text}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Business Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="col-span-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Business Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-200" />
                    <div className="space-y-4">
                      {healthData.timeline.map((item, i) => (
                        <div key={i} className="flex items-start gap-4 relative">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                              item.type === 'positive'
                                ? 'bg-emerald-500'
                                : 'bg-red-500'
                            }`}
                          >
                            {item.type === 'positive' ? (
                              <CheckCircle className="w-3 h-3 text-white" />
                            ) : (
                              <AlertCircle className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <div className="flex-1 pt-0.5">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900">{item.event}</p>
                              <span className="text-xs text-gray-500">{item.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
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
