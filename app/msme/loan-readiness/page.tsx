'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  FileCheck,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { HealthScoreGauge } from '@/components/health-score-gauge';
import Link from 'next/link';
import { formatCompactCurrency } from '@/lib/utils';

const readinessData = {
  score: 92,
  factors: [
    { name: 'Financial Health Score', score: 78, weight: 25, status: 'pass', threshold: 70 },
    { name: 'GST Compliance', score: 95, weight: 20, status: 'pass', threshold: 80 },
    { name: 'Cash Flow Stability', score: 82, weight: 20, status: 'pass', threshold: 60 },
    { name: 'Business Stability (Years)', score: 8, weight: 15, status: 'pass', threshold: 3 },
    { name: 'EPFO Consistency', score: 88, weight: 10, status: 'pass', threshold: 70 },
    { name: 'Revenue Trend', score: 74, weight: 10, status: 'pass', threshold: 50 },
  ],
  preApproved: {
    amount: 5000000,
    interestRate: 10.5,
    tenure: 'Up to 36 months',
  },
  nextSteps: [
    'Complete Account Aggregator connection for higher limit',
    'Improve working capital ratio for better rates',
    'Apply for loan to get instant approval decision',
  ],
};

export default function LoanReadinessPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MSMESidebar />
      <DashboardHeader userName="Rahul Kumar" role="msme" />

      <main className="pl-64 pt-16">
        <div className="p-8">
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
              <h1 className="text-2xl font-bold text-gray-900">Loan Readiness</h1>
              <p className="text-gray-600">Check your eligibility and pre-approved offers</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Readiness Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-4"
            >
              <Card className="h-full bg-gradient-to-br from-idbi-primary to-idbi-primary-dark text-white">
                <CardContent className="pt-6 flex flex-col items-center">
                  <HealthScoreGauge score={readinessData.score} size="lg" />
                  <h3 className="text-xl font-bold mt-6">Ready to Apply</h3>
                  <p className="text-sm text-white/70 mt-2">All criteria passed</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pre-approved Offer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="col-span-8"
            >
              <Card className="h-full border-emerald-200 bg-emerald-50/50">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge className="bg-emerald-100 text-emerald-700 mb-4">
                        <Shield className="w-3 h-3 mr-1" />
                        Pre-Approved Offer
                      </Badge>
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">
                        {formatCompactCurrency(readinessData.preApproved.amount)}
                      </h3>
                      <p className="text-gray-600">
                        at {readinessData.preApproved.interestRate}% interest • {readinessData.preApproved.tenure}
                      </p>
                    </div>
                    <Link href="/msme/apply-loan">
                      <Button className="bg-idbi-primary hover:bg-idbi-primary-dark">
                        Apply Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Eligibility Factors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Eligibility Factors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {readinessData.factors.map((factor) => (
                      <div key={factor.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {factor.status === 'pass' ? (
                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-amber-500" />
                          )}
                          <span className="text-gray-900">{factor.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Progress value={typeof factor.score === 'number' ? factor.score : 0} className="w-24 h-2" />
                          <span className="w-12 text-right font-medium">{factor.score}%</span>
                          <Badge variant="outline" className={factor.status === 'pass' ? 'border-emerald-200 text-emerald-700' : 'border-amber-200 text-amber-700'}>
                            {factor.status === 'pass' ? 'Pass' : 'Improve'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Improvement Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {readinessData.nextSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-idbi-primary/10 text-idbi-primary flex items-center justify-center text-sm font-medium">
                          {i + 1}
                        </div>
                        <span className="text-sm text-gray-700">{step}</span>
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
