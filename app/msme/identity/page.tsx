'use client';

import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Shield,
  Database,
  Clock,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { HealthScoreGauge } from '@/components/health-score-gauge';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

const identityData = {
  lastUpdated: '2026-07-08',
  dataSources: [
    { name: 'GST Network', status: 'connected', lastSync: '2026-07-08', score: 95, icon: 'file-check' },
    { name: 'Banking', status: 'connected', lastSync: '2026-07-08', score: 82, icon: 'building' },
    { name: 'UPI', status: 'connected', lastSync: '2026-07-07', score: 78, icon: 'credit-card' },
    { name: 'EPFO', status: 'connected', lastSync: '2026-07-08', score: 88, icon: 'users' },
    { name: 'Account Aggregator', status: 'pending', lastSync: '-', score: null, icon: 'link' },
  ],
  trustScore: 86,
  verificationHistory: [
    { date: '2026-07-01', event: 'Initial identity created', status: 'success' },
    { date: '2026-07-03', event: 'GST data linked', status: 'success' },
    { date: '2026-07-05', event: 'Banking data verified', status: 'success' },
    { date: '2026-07-08', event: 'EPFO data synced', status: 'success' },
  ],
};

export default function FinancialIdentityPage() {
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
              <h1 className="text-2xl font-bold text-gray-900">Financial Identity</h1>
              <p className="text-gray-600">Your unified digital financial profile</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-12 gap-6">
            {/* Trust Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-4"
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-idbi-primary" />
                    Identity Trust Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center pt-8">
                  <HealthScoreGauge score={identityData.trustScore} size="lg" />
                  <p className="text-sm text-gray-500 mt-6 text-center">
                    Derived from verified financial data sources
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Data Sources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="col-span-8"
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Connected Data Sources</CardTitle>
                  <Button variant="outline" size="sm">
                    Add Source
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {identityData.dataSources.map((source) => (
                      <div
                        key={source.name}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-idbi-primary/10 flex items-center justify-center">
                            <Database className="w-5 h-5 text-idbi-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{source.name}</p>
                            <p className="text-xs text-gray-500">Last sync: {source.lastSync}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {source.score !== null && (
                            <div className="text-right">
                              <p className="text-xl font-bold text-idbi-primary">{source.score}%</p>
                              <p className="text-xs text-gray-500">Score</p>
                            </div>
                          )}
                          <Badge
                            className={
                              source.status === 'connected'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-700'
                            }
                          >
                            {source.status === 'connected' ? (
                              <>
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Connected
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                Pending
                              </>
                            )}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Verification History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-12"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-500" />
                    Verification History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-8">
                    {identityData.verificationHistory.map((event, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${event.status === 'success' ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                        <div>
                          <p className="text-sm font-medium">{event.event}</p>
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
      </main>
    </div>
  );
}
