'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Shield, Building2, UserCog, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { SutraLogo } from '@/components/idbi-logo';
import { cn } from '@/lib/utils';

type UserRole = 'msme' | 'credit_officer' | 'admin';

const roles = [
  {
    id: 'msme',
    label: 'MSME Business',
    description: 'Business owner applying for credit',
    icon: Building2,
    color: 'idbi-primary',
  },
  {
    id: 'credit_officer',
    label: 'Credit Officer',
    description: 'Review and approve applications',
    icon: Shield,
    color: 'idbi-secondary',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'System administration',
    icon: UserCog,
    color: 'gray',
  },
] as const;

export default function SignInPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>('msme');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate auth delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Redirect based on role
    const routes: Record<UserRole, string> = {
      msme: '/msme/dashboard',
      credit_officer: '/officer/dashboard',
      admin: '/admin/dashboard',
    };

    router.push(routes[selectedRole]);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-idbi-primary to-idbi-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

        <div className="flex flex-col justify-center items-center relative z-10 w-full p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">IDBI Sutra</h1>
                <p className="text-sm text-white/70">Credit Intelligence Platform</p>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative mb-12">
              <div className="aspect-square max-w-sm mx-auto">
                <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
                  {/* Background circles */}
                  <circle cx="200" cy="200" r="150" fill="white" fillOpacity="0.05" />
                  <circle cx="200" cy="200" r="100" fill="white" fillOpacity="0.08" />
                  <circle cx="200" cy="200" r="50" fill="white" fillOpacity="0.1" />

                  {/* Data points */}
                  <circle cx="200" cy="80" r="12" fill="#F58220" />
                  <circle cx="320" cy="200" r="12" fill="white" fillOpacity="0.8" />
                  <circle cx="200" cy="320" r="12" fill="#F58220" />
                  <circle cx="80" cy="200" r="12" fill="white" fillOpacity="0.8" />

                  {/* Connecting lines */}
                  <path d="M200 80 L320 200 L200 320 L80 200 Z" stroke="white" strokeOpacity="0.2" strokeWidth="2" />

                  {/* Center icon */}
                  <rect x="160" y="160" width="80" height="80" rx="16" fill="white" fillOpacity="0.9" />
                  <path d="M180 200h40M200 180v40" stroke="#0B7A65" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                'Unified Financial Identity for MSMEs',
                'AI-Powered Credit Assessment',
                'Transparent & Explainable Decisions',
              ].map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-white/90"
                >
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8">
            <SutraLogo />
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>

          {/* Sign In Form */}
          <form onSubmit={handleSignIn} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="mt-1.5 h-12"
                  defaultValue="demo@idbi.sutra"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/auth/forgot-password" className="text-sm text-idbi-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative mt-1.5">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="h-12 pr-10"
                    defaultValue="demo123"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                  Remember me for 30 days
                </Label>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-idbi-primary hover:bg-idbi-primary-dark"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-50 text-gray-500">Select your role</span>
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-3">
            {roles.map((role) => (
              <Card
                key={role.id}
                className={cn(
                  'cursor-pointer transition-all duration-200',
                  selectedRole === role.id
                    ? `border-${role.color} bg-${role.color}/5 ring-2 ring-${role.color}/20`
                    : 'border-gray-200 hover:border-gray-300'
                )}
                onClick={() => setSelectedRole(role.id as UserRole)}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center',
                      selectedRole === role.id
                        ? `bg-${role.color} text-white`
                        : 'bg-gray-100 text-gray-400'
                    )}
                  >
                    <role.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{role.label}</p>
                    <p className="text-sm text-gray-500">{role.description}</p>
                  </div>
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                      selectedRole === role.id ? `border-${role.color}` : 'border-gray-300'
                    )}
                  >
                    {selectedRole === role.id && (
                      <div className={`w-2.5 h-2.5 rounded-full bg-${role.color}`} />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-gray-600 mt-8">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="text-idbi-primary font-medium hover:underline">
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
