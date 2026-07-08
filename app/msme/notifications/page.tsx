'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Check, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { formatRelativeDate } from '@/lib/utils';

const notifications = [
  {
    id: 1,
    title: 'Financial Health Score Updated',
    message: 'Your health score improved by 3 points to 78 due to recent GST filing.',
    type: 'info',
    read: false,
    date: '2026-07-08T10:30:00',
  },
  {
    id: 2,
    title: 'Pre-Approved Offer Available',
    message: 'Congratulations! You have a pre-approved loan offer of ₹50 Lakhs.',
    type: 'success',
    read: false,
    date: '2026-07-07T14:00:00',
  },
  {
    id: 3,
    title: 'GST Filing Reminder',
    message: 'Your GST return for June is due in 5 days. Ensure timely filing.',
    type: 'warning',
    read: true,
    date: '2026-07-05T09:00:00',
  },
  {
    id: 4,
    title: 'Bank Statement Synced',
    message: 'Your bank statements have been automatically fetched and analyzed.',
    type: 'info',
    read: true,
    date: '2026-07-04T18:30:00',
  },
  {
    id: 5,
    title: 'AI Recommendation',
    message: 'Consider improving working capital ratio for better loan terms.',
    type: 'recommendation',
    read: true,
    date: '2026-07-02T11:00:00',
  },
];

const typeStyles = {
  info: 'bg-blue-50 border-blue-200',
  success: 'bg-emerald-50 border-emerald-200',
  warning: 'bg-amber-50 border-amber-200',
  recommendation: 'bg-purple-50 border-purple-200',
};

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MSMESidebar />
      <DashboardHeader userName="Rahul Kumar" role="msme" />

      <main className="pl-64 pt-16">
        <div className="p-8">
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
                <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                <p className="text-gray-600">Stay updated on your financial activity</p>
              </div>
            </div>
            <Button variant="outline">
              <Check className="w-4 h-4 mr-2" />
              Mark All Read
            </Button>
          </motion.div>

          <div className="space-y-3">
            {notifications.map((notification, i) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={`${typeStyles[notification.type as keyof typeof typeStyles]} ${!notification.read ? 'border-l-4' : ''}`}>
                  <CardContent className="flex items-start justify-between py-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                        <Bell className="w-5 h-5 text-idbi-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-900">{notification.title}</h3>
                          {!notification.read && (
                            <Badge className="bg-idbi-primary/20 text-idbi-primary text-xs">New</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        <p className="text-xs text-gray-400 mt-2">{formatRelativeDate(notification.date)}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4 text-gray-400" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
