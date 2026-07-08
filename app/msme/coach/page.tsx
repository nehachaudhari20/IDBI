'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Sparkles,
  Target,
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowRight,
  Zap,
  BarChart3,
  Calendar,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const coachData = {
  currentScore: 78,
  potentialScore: 92,
  recommendations: [
    {
      id: 1,
      title: 'Improve GST Consistency',
      description: 'File returns 3 days before deadline to avoid delays',
      impact: '+5 points',
      impactValue: 5,
      category: 'compliance',
      effort: 'low',
      estimatedDays: 30,
      status: 'pending',
    },
    {
      id: 2,
      title: 'Increase Working Capital Ratio',
      description: 'Accelerate receivables collection from 45 to 30 days',
      impact: '+8 points',
      impactValue: 8,
      category: 'financial',
      effort: 'medium',
      estimatedDays: 60,
      status: 'pending',
    },
    {
      id: 3,
      title: 'Maintain Average Bank Balance',
      description: 'Keep minimum 15% of monthly revenue as operational buffer',
      impact: '+4 points',
      impactValue: 4,
      category: 'operational',
      effort: 'low',
      estimatedDays: 30,
      status: 'pending',
    },
    {
      id: 4,
      title: 'Reduce Payment Delays',
      description: 'Negotiate better terms with suppliers for timely payments',
      impact: '+6 points',
      impactValue: 6,
      category: 'financial',
      effort: 'high',
      estimatedDays: 90,
      status: 'pending',
    },
  ],
  roadmap: [
    { current: 78, target: 83, action: 'GST Consistency', timeline: '1 month' },
    { current: 83, target: 87, action: 'Working Capital', timeline: '2 months' },
    { current: 87, target: 92, action: 'Payment Delays', timeline: '3 months' },
  ],
  recentImprovements: [
    { date: 'Jun 2026', action: 'Reduced payment cycle by 5 days', scoreChange: '+2' },
    { date: 'May 2026', action: 'Improved GST filing timeliness', scoreChange: '+3' },
    { date: 'Apr 2026', action: 'Increased operational buffer', scoreChange: '+1' },
  ],
};

export default function FinancialCoachPage() {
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
            className="flex items-center gap-4 mb-8"
          >
            <Link href="/msme/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Financial Coach</h1>
              <p className="text-gray-600">AI-powered recommendations to improve your financial health</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Score Potential */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="col-span-6"
            >
              <Card className="h-full bg-gradient-to-br from-idbi-primary to-idbi-primary-dark text-white">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Target className="w-6 h-6" />
                    <h2 className="text-lg font-semibold">Score Improvement Potential</h2>
                  </div>

                  <div className="flex items-center justify-between mb-8">
                    <div className="text-center">
                      <p className="text-4xl font-bold">{coachData.currentScore}</p>
                      <p className="text-sm text-white/70">Current Score</p>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-white" style={{ width: '100%' }} />
                      </div>
                      <ArrowRight className="w-6 h-6 mx-2" />
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-idbi-secondary">{coachData.potentialScore}</p>
                      <p className="text-sm text-white/70">Potential Score</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {coachData.roadmap.map((step, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-semibold">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{step.action}</p>
                          <p className="text-xs text-white/60">{step.timeline}</p>
                        </div>
                        <div className="text-sm">
                          <span>{step.current}</span>
                          <span className="mx-1">→</span>
                          <span className="text-idbi-secondary font-semibold">{step.target}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-6"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-idbi-primary" />
                    Improvement Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-idbi-primary/5 rounded-xl">
                      <p className="text-3xl font-bold text-idbi-primary">+14</p>
                      <p className="text-sm text-gray-600">Points Possible</p>
                    </div>
                    <div className="text-center p-4 bg-idbi-secondary/10 rounded-xl">
                      <p className="text-3xl font-bold text-idbi-secondary">4</p>
                      <p className="text-sm text-gray-600">Actions Needed</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-xl">
                      <p className="text-3xl font-bold text-emerald-600">90d</p>
                      <p className="text-sm text-gray-600">Est. Timeline</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Total Recommendations</span>
                      <span className="font-semibold">{coachData.recommendations.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">High Impact Actions</span>
                      <span className="font-semibold text-idbi-primary">2</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Approval Probability</span>
                      <span className="font-semibold text-emerald-600 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +35%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommendation Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-idbi-secondary" />
                    Action Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {coachData.recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="border border-gray-100 rounded-xl p-4 hover:border-idbi-primary/30 hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                              <Badge
                                variant="outline"
                                className={
                                  rec.effort === 'low'
                                    ? 'border-emerald-200 text-emerald-700 bg-emerald-50'
                                    : rec.effort === 'medium'
                                    ? 'border-amber-200 text-amber-700 bg-amber-50'
                                    : 'border-red-200 text-red-700 bg-red-50'
                                }
                              >
                                {rec.effort} effort
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {rec.estimatedDays} days
                              </span>
                              <span className="flex items-center gap-1">
                                <Zap className="w-3 h-3" />
                                {rec.impact} improvement
                              </span>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <div className="w-12 h-12 rounded-full bg-idbi-primary/10 flex items-center justify-center mb-2">
                              <span className="font-bold text-idbi-primary">+{rec.impactValue}</span>
                            </div>
                            <Button size="sm" variant="outline">
                              Start
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Improvements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Recent Improvements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {coachData.recentImprovements.map((improvement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{improvement.action}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-gray-500">{improvement.date}</span>
                            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                              {improvement.scoreChange}
                            </Badge>
                          </div>
                        </div>
                      </div>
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
