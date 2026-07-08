'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Shield,
  Brain,
  LineChart,
  Sparkles,
  FileCheck,
  CreditCard,
  Bell,
  CheckCircle,
  TrendingUp,
  Award,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PublicNavbar } from '@/components/public-navbar';
import { Footer } from '@/components/footer';

const features = [
  {
    icon: Shield,
    title: 'Financial Identity',
    description: 'Create a unified financial identity by securely connecting GST, banking, UPI, and EPFO data.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: CreditCard,
    title: 'Financial Health Card',
    description: 'Get a comprehensive health score that reflects your business creditworthiness.',
    gradient: 'from-idbi-primary to-idbi-primary-dark',
  },
  {
    icon: Brain,
    title: 'AI Underwriting',
    description: 'Explainable AI provides transparent credit decisions with detailed reasoning.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    icon: Bell,
    title: 'Portfolio Monitoring',
    description: 'Continuous monitoring with early warning alerts and risk assessment.',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    icon: Sparkles,
    title: 'Financial Coach',
    description: 'Personalized recommendations to improve your financial health score.',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: FileCheck,
    title: 'Explainability',
    description: 'Understand every factor affecting your credit decision with full transparency.',
    gradient: 'from-cyan-500 to-blue-600',
  },
];

const steps = [
  { step: '01', title: 'Connect', description: 'Securely link your GST, bank accounts, UPI, and EPFO through Account Aggregator.', icon: Link },
  { step: '02', title: 'Analyze', description: 'Our AI processes your financial data to understand your business health.', icon: Brain },
  { step: '03', title: 'Generate Identity', description: 'Receive your unique Financial Identity with a comprehensive health score.', icon: Shield },
  { step: '04', title: 'Apply', description: 'Apply for loans with your verified financial identity for faster approvals.', icon: FileCheck },
  { step: '05', title: 'Monitor', description: 'Track your loan status and receive ongoing financial health insights.', icon: LineChart },
];

const testimonials = [
  {
    quote: 'IDBI Sutra transformed our loan application experience. We got approved in 3 days instead of weeks.',
    author: 'Rajesh Kumar',
    role: 'Founder, TechParts Manufacturing',
    rating: 5,
  },
  {
    quote: 'The Financial Health Card helped us understand exactly what we needed to improve for better terms.',
    author: 'Priya Sharma',
    role: 'CEO, FreshDeal Logistics',
    rating: 5,
  },
  {
    quote: 'Transparent and fast. The AI explanations made us understand our creditworthiness better.',
    author: 'Ankit Patel',
    role: 'MD, Gujarat Textiles Co.',
    rating: 5,
  },
];

const stats = [
  { value: '50,000+', label: 'MSMEs Onboarded' },
  { value: '₹2,500Cr+', label: 'Loans Disbursed' },
  { value: '85%', label: 'Faster Approvals' },
  { value: '4.8', label: 'Customer Rating' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwQjdBNjUiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-idbi-primary/10 text-idbi-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Powered by AI
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
                <span className="text-idbi-primary">IDBI Sutra</span>
              </h1>

              <p className="text-2xl lg:text-3xl font-semibold text-gray-700 mb-4">
                AI-Powered Credit Intelligence Platform for MSMEs
              </p>

              <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Transform fragmented financial data into trusted lending intelligence through Financial Identity,
                Explainable Underwriting and Continuous Monitoring.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/auth/signin">
                  <Button size="lg" className="bg-idbi-primary hover:bg-idbi-primary-dark text-white px-8 h-14 text-lg rounded-xl shadow-lg shadow-idbi-primary/25 hover:shadow-xl hover:shadow-idbi-primary/30 transition-all">
                    Start Assessment
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="h-14 text-lg px-8 rounded-xl border-2">
                    Explore Features
                  </Button>
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-idbi-primary" />
                  Bank-grade Security
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-idbi-primary" />
                  3-day Approvals
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-idbi-primary to-idbi-primary-dark rounded-2xl p-1 shadow-2xl shadow-idbi-primary/20">
                <div className="bg-gray-900 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-800">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="flex-1 text-center">
                      <span className="text-gray-400 text-sm font-mono">sutra.idbi.bank</span>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50">
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      {[
                        { label: 'Health Score', value: '78', color: 'text-emerald-600' },
                        { label: 'Risk Level', value: 'Low', color: 'text-idbi-primary' },
                        { label: 'Loan Eligible', value: '₹25L', color: 'text-gray-900' },
                      ].map((stat) => (
                        <div key={stat.label} className="bg-white rounded-lg p-3 text-center shadow-sm">
                          <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                          <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-medium text-gray-600">Revenue Trend</span>
                        <span className="text-xs text-emerald-600 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> +18%
                        </span>
                      </div>
                      <div className="flex items-end gap-1 h-16">
                        {[40, 65, 45, 70, 55, 80, 75, 90].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-idbi-primary to-idbi-primary/60 rounded-t"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 bg-idbi-primary/5 border border-idbi-primary/20 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-idbi-primary/20 flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-idbi-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">AI Recommendation</p>
                          <p className="text-xs text-gray-600">Maintain GST consistency for +5 score improvement</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-4 top-20 bg-white rounded-xl shadow-lg p-4 hidden lg:block"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">GST Verified</p>
                    <p className="text-xs text-gray-500">100% Compliance</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -left-4 bottom-32 bg-white rounded-xl shadow-lg p-4 hidden lg:block"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-idbi-secondary/20 flex items-center justify-center">
                    <Award className="w-4 h-4 text-idbi-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pre-Approved</p>
                    <p className="text-xs text-gray-500">Up to ₹50 Lakhs</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-3xl lg:text-4xl font-bold text-idbi-primary mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Everything Your Business Needs
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Powerful tools to build your financial identity and access credit on your terms.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden group">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From data connection to loan approval in five simple steps.
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-idbi-primary/0 via-idbi-primary/30 to-idbi-primary/0 hidden lg:block" />

            <div className="grid md:grid-cols-5 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  viewport={{ once: true }}
                  className="relative text-center"
                >
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-idbi-primary/30 hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-idbi-primary to-idbi-primary-dark flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-idbi-primary/20">
                      {step.step}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted by MSMEs Across India
            </h2>
            <p className="text-lg text-gray-600">
              See how businesses like yours are benefiting from IDBI Sutra.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-white border-0 shadow-sm">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <Star key={j} className="w-5 h-5 fill-idbi-secondary text-idbi-secondary" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-idbi-primary/10 flex items-center justify-center">
                        <span className="text-idbi-primary font-semibold">
                          {testimonial.author.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.author}</p>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-idbi-primary to-idbi-primary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business Credit?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of MSMEs using IDBI Sutra to access better credit with full transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin">
                <Button size="lg" className="bg-white text-idbi-primary hover:bg-gray-100 px-8 h-14 text-lg rounded-xl">
                  Start Your Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
