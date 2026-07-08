'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Building2,
  FileText,
  Send,
  Calculator,
  Banknote,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { MSMESidebar } from '@/components/msme-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { formatCompactCurrency, formatCurrency } from '@/lib/utils';

const steps = [
  { id: 1, title: 'Loan Type', icon: Building2 },
  { id: 2, title: 'Amount & Tenure', icon: Banknote },
  { id: 3, title: 'Review Identity', icon: FileText },
  { id: 4, title: 'Confirm', icon: Send },
];

const loanTypes = [
  {
    id: 'working_capital',
    name: 'Working Capital Loan',
    description: 'Finance day-to-day operations and manage cash flow',
    icon: Calculator,
    maxAmount: 5000000,
    minTenure: 6,
    maxTenure: 36,
    interestRate: 10.5,
  },
  {
    id: 'equipment',
    name: 'Equipment Loan',
    description: 'Purchase machinery and business equipment',
    icon: Building2,
    maxAmount: 10000000,
    minTenure: 12,
    maxTenure: 60,
    interestRate: 11.0,
  },
  {
    id: 'term_loan',
    name: 'Term Loan',
    description: 'Long-term financing for business expansion',
    icon: CreditCard,
    maxAmount: 25000000,
    minTenure: 24,
    maxTenure: 84,
    interestRate: 11.5,
  },
];

const financialIdentity = {
  overallScore: 78,
  gstCompliance: 95,
  revenueGrowth: '18% YoY',
  stability: 'Good',
  riskLevel: 'Low',
  preApprovedAmount: 5000000,
};

export default function ApplyLoanPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedLoanType, setSelectedLoanType] = useState<string | null>(null);
  const [amount, setAmount] = useState(2500000);
  const [tenure, setTenure] = useState(36);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedLoan = loanTypes.find((l) => l.id === selectedLoanType);
  const emi = selectedLoan
    ? Math.round((amount * (selectedLoan.interestRate / 100 / 12) * Math.pow(1 + selectedLoan.interestRate / 100 / 12, tenure)) / (Math.pow(1 + selectedLoan.interestRate / 100 / 12, tenure) - 1))
    : 0;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MSMESidebar />
        <DashboardHeader userName="Rahul Kumar" role="msme" />
        <main className="pl-64 pt-16">
          <div className="p-8 flex items-center justify-center min-h-[80vh]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-md"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center"
              >
                <Check className="w-12 h-12 text-emerald-600" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
              <p className="text-gray-600 mb-6">
                Your loan application has been submitted successfully. Our credit team will review your application within 2-3 business days.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500 mb-1">Application Reference</p>
                <p className="text-lg font-mono font-semibold text-idbi-primary">IDBI-2026-78234</p>
              </div>
              <Link href="/msme/dashboard">
                <Button className="bg-idbi-primary hover:bg-idbi-primary-dark">
                  Back to Dashboard
                </Button>
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MSMESidebar />
      <DashboardHeader userName="Rahul Kumar" role="msme" />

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
              <h1 className="text-2xl font-bold text-gray-900">Apply for Loan</h1>
              <p className="text-gray-600">Complete the application in 4 easy steps</p>
            </div>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {steps.map((step, i) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        currentStep > step.id
                          ? 'bg-idbi-primary text-white'
                          : currentStep === step.id
                          ? 'bg-idbi-primary text-white ring-4 ring-idbi-primary/20'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {currentStep > step.id ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className={`text-xs mt-2 ${currentStep >= step.id ? 'text-idbi-primary font-medium' : 'text-gray-500'}`}>
                      {step.title}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`w-24 h-1 mx-4 rounded ${
                        currentStep > step.id ? 'bg-idbi-primary' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Step Content */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {/* Step 1: Loan Type */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Loan Type</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup
                        value={selectedLoanType || ''}
                        onValueChange={setSelectedLoanType}
                        className="grid gap-4"
                      >
                        {loanTypes.map((loan) => (
                          <div
                            key={loan.id}
                            className={`border rounded-xl p-4 cursor-pointer transition-all ${
                              selectedLoanType === loan.id
                                ? 'border-idbi-primary bg-idbi-primary/5 ring-2 ring-idbi-primary/20'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setSelectedLoanType(loan.id)}
                          >
                            <div className="flex items-start gap-4">
                              <RadioGroupItem value={loan.id} id={loan.id} className="mt-1" />
                              <div className="flex-1">
                                <Label htmlFor={loan.id} className="text-base font-semibold cursor-pointer">
                                  {loan.name}
                                </Label>
                                <p className="text-sm text-gray-600 mt-1">{loan.description}</p>
                                <div className="flex gap-4 mt-3">
                                  <Badge variant="outline">Max: {formatCompactCurrency(loan.maxAmount)}</Badge>
                                  <Badge variant="outline">{loan.interestRate}% Interest</Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </RadioGroup>

                      <div className="flex justify-end mt-6">
                        <Button
                          onClick={() => setCurrentStep(2)}
                          disabled={!selectedLoanType}
                          className="bg-idbi-primary hover:bg-idbi-primary-dark"
                        >
                          Continue
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 2: Amount & Tenure */}
              {currentStep === 2 && selectedLoan && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Amount & Tenure</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {/* Pre-approved Banner */}
                      <div className="bg-gradient-to-r from-idbi-primary/10 to-idbi-secondary/10 rounded-xl p-4 mb-6">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-idbi-secondary" />
                          <span className="text-sm font-medium">
                            Based on your Financial Identity, you have a pre-approved limit of{' '}
                            <span className="font-bold text-idbi-primary">{formatCompactCurrency(financialIdentity.preApprovedAmount)}</span>
                          </span>
                        </div>
                      </div>

                      <div className="space-y-8">
                        {/* Loan Amount */}
                        <div>
                          <Label className="text-base font-medium mb-4 block">Loan Amount</Label>
                          <div className="flex items-center gap-4">
                            <Input
                              type="number"
                              value={amount}
                              onChange={(e) => setAmount(Number(e.target.value))}
                              className="text-2xl font-bold h-14 w-48"
                            />
                            <span className="text-gray-500">INR</span>
                          </div>
                          <div className="mt-4">
                            <Slider
                              value={[amount]}
                              onValueChange={([v]) => setAmount(v)}
                              min={100000}
                              max={selectedLoan.maxAmount}
                              step={100000}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                              <span>₹1 Lakh</span>
                              <span>{formatCompactCurrency(selectedLoan.maxAmount)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Tenure */}
                        <div>
                          <Label className="text-base font-medium mb-4 block">Tenure</Label>
                          <div className="flex items-center gap-4">
                            <Input
                              type="number"
                              value={tenure}
                              onChange={(e) => setTenure(Number(e.target.value))}
                              className="text-2xl font-bold h-14 w-24"
                            />
                            <span className="text-gray-500">months</span>
                          </div>
                          <div className="mt-4">
                            <Slider
                              value={[tenure]}
                              onValueChange={([v]) => setTenure(v)}
                              min={selectedLoan.minTenure}
                              max={selectedLoan.maxTenure}
                              step={6}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-2">
                              <span>{selectedLoan.minTenure} months</span>
                              <span>{selectedLoan.maxTenure} months</span>
                            </div>
                          </div>
                        </div>

                        {/* EMI Preview */}
                        <div className="bg-gray-50 rounded-xl p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Estimated EMI</p>
                              <p className="text-3xl font-bold text-idbi-primary">{formatCurrency(emi)}/mo</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Interest Rate</p>
                              <p className="text-xl font-bold">{selectedLoan.interestRate}% p.a.</p>
                            </div>
                          </div>
                          <div className="flex gap-6 mt-4 pt-4 border-t border-gray-200">
                            <div>
                              <p className="text-xs text-gray-500">Principal</p>
                              <p className="font-semibold">{formatCurrency(amount)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Total Interest</p>
                              <p className="font-semibold">{formatCurrency(emi * tenure - amount)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Total Payment</p>
                              <p className="font-semibold">{formatCurrency(emi * tenure)}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setCurrentStep(1)}>
                          Back
                        </Button>
                        <Button
                          onClick={() => setCurrentStep(3)}
                          className="bg-idbi-primary hover:bg-idbi-primary-dark"
                        >
                          Continue
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 3: Review Identity */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Review Your Financial Identity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-6">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div>
                            <p className="text-sm text-gray-500">Overall Health Score</p>
                            <p className="text-2xl font-bold text-idbi-primary">{financialIdentity.overallScore}/100</p>
                          </div>
                          <Progress value={financialIdentity.overallScore} className="w-32 h-3" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-sm text-gray-500">GST Compliance</p>
                            <p className="text-xl font-bold">{financialIdentity.gstCompliance}%</p>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-sm text-gray-500">Revenue Growth</p>
                            <p className="text-xl font-bold text-emerald-600">{financialIdentity.revenueGrowth}</p>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-sm text-gray-500">Business Stability</p>
                            <p className="text-xl font-bold">{financialIdentity.stability}</p>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-sm text-gray-500">Risk Level</p>
                            <p className="text-xl font-bold text-emerald-600">{financialIdentity.riskLevel}</p>
                          </div>
                        </div>

                        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-idbi-secondary" />
                            <span className="font-medium">AI Assessment: Recommended for Approval</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2 ml-7">
                            Your financial identity demonstrates strong fundamentals for loan approval.
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setCurrentStep(2)}>
                          Back
                        </Button>
                        <Button
                          onClick={() => setCurrentStep(4)}
                          className="bg-idbi-primary hover:bg-idbi-primary-dark"
                        >
                          Review & Submit
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 4: Confirm */}
              {currentStep === 4 && selectedLoan && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Confirm Your Application</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {/* Loan Summary */}
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-semibold mb-4">Loan Summary</h4>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-gray-500">Loan Type</p>
                              <p className="font-medium">{selectedLoan.name}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Loan Amount</p>
                              <p className="font-medium">{formatCurrency(amount)}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Tenure</p>
                              <p className="font-medium">{tenure} months</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Interest Rate</p>
                              <p className="font-medium">{selectedLoan.interestRate}% p.a.</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">EMI</p>
                              <p className="font-bold text-idbi-primary">{formatCurrency(emi)}/mo</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Total Interest</p>
                              <p className="font-medium">{formatCurrency(emi * tenure - amount)}</p>
                            </div>
                          </div>
                        </div>

                        {/* Terms */}
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <input type="checkbox" id="terms" className="mt-1" />
                            <Label htmlFor="terms" className="text-sm">
                              I agree to the terms and conditions of IDBI Bank loan agreement
                            </Label>
                          </div>
                          <div className="flex items-start gap-2">
                            <input type="checkbox" id="consent" className="mt-1" />
                            <Label htmlFor="consent" className="text-sm">
                              I authorize IDBI Bank to access my financial data for credit assessment
                            </Label>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setCurrentStep(3)}>
                          Back
                        </Button>
                        <Button
                          onClick={handleSubmit}
                          disabled={isSubmitting}
                          className="bg-idbi-primary hover:bg-idbi-primary-dark"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Application
                              <Send className="ml-2 w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
