'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Filter,
  Eye,
  Download,
  ChevronDown,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { formatCompactCurrency, formatDate, formatRelativeDate } from '@/lib/utils';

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
  {
    id: 'APL-2026-006',
    businessName: 'Metro Furnishings',
    industry: 'Retail',
    healthScore: 72,
    riskLevel: 'low',
    amount: 3500000,
    recommended: 'Approve',
    status: 'approved',
    appliedDate: '2026-06-30',
  },
  {
    id: 'APL-2026-007',
    businessName: 'AgriFresh Products',
    industry: 'Agriculture',
    healthScore: 58,
    riskLevel: 'medium',
    amount: 2000000,
    recommended: 'Review',
    status: 'clarification_needed',
    appliedDate: '2026-06-28',
  },
  {
    id: 'APL-2026-008',
    businessName: 'QuickDeliver Logistics',
    industry: 'Logistics',
    healthScore: 42,
    riskLevel: 'high',
    amount: 5000000,
    recommended: 'Reject',
    status: 'rejected',
    appliedDate: '2026-06-25',
  },
];

const riskColors = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

const statusColors = {
  pending: 'bg-gray-100 text-gray-700',
  under_review: 'bg-blue-100 text-blue-700',
  approved: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
  clarification_needed: 'bg-amber-100 text-amber-700',
};

export default function ApplicationsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');

  const filteredApplications = applications.filter((app) => {
    const matchesSearch = app.businessName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesRisk = riskFilter === 'all' || app.riskLevel === riskFilter;
    return matchesSearch && matchesStatus && matchesRisk;
  });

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
                <h1 className="text-2xl font-bold text-gray-900">All Applications</h1>
                <p className="text-gray-600">Review and manage loan applications</p>
              </div>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="pt-4">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by business name..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="under_review">Under Review</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="clarification_needed">Clarification</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={riskFilter} onValueChange={setRiskFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Risk Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Risk</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Applications Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Application ID</TableHead>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Industry</TableHead>
                      <TableHead>Health Score</TableHead>
                      <TableHead>Risk</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Recommendation</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredApplications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-mono text-xs">{app.id}</TableCell>
                        <TableCell className="font-medium">{app.businessName}</TableCell>
                        <TableCell className="text-gray-600">{app.industry}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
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
                          <Badge className={riskColors[app.riskLevel as keyof typeof riskColors]}>
                            {app.riskLevel.charAt(0).toUpperCase() + app.riskLevel.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatCompactCurrency(app.amount)}</TableCell>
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
                        <TableCell>
                          <Badge className={statusColors[app.status as keyof typeof statusColors]}>
                            {app.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500 text-sm">
                          {formatRelativeDate(app.appliedDate)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Link href={`/officer/workspace/${app.id}`}>
                            <Button size="sm" variant="outline">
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
        </div>
      </main>
    </div>
  );
}
