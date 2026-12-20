'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { BRAND_LOGO } from '@/lib/constants';

export default function CustomerLoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      if (res.user?.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/account');
      }
    } else {
      setError(res.error || 'Invalid credentials. Please verify and try again.');
    }
  };

  const handleDemoCustomerLogin = () => {
    setEmail('customer@example.com');
    setPassword('customer123');
  };

  return (
    <div className="min-h-screen bg-zinc-50/50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex flex-col items-center group mb-3">
          <img
            src={BRAND_LOGO}
            alt="SA Boutique & Cosmetics"
            className="w-16 h-16 rounded-2xl object-cover border border-gold/60 shadow-md mb-2"
          />
          <span className="block text-2xl font-serif tracking-[0.25em] uppercase font-bold text-black">
            SA BOUTIQUE
          </span>
          <span className="block text-[10px] tracking-[0.35em] uppercase text-gold font-medium">
            BOUTIQUE &amp; COSMETICS
          </span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 mt-2">
          Sign In to Your Account
        </h2>
        <p className="mt-1 text-xs text-zinc-500">
          Access your past orders, manage addresses, and view your private wishlist.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl border border-zinc-200 rounded-3xl">
          {error && (
            <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="e.g. customer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-50/60 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-zinc-50/60 border border-zinc-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-black transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl shadow-lg transition flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 text-gold" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Customer Button */}
          <div className="mt-6 pt-5 border-t border-zinc-100">
            <button
              type="button"
              onClick={handleDemoCustomerLogin}
              className="w-full py-2.5 px-3 bg-amber-50 hover:bg-amber-100/70 border border-amber-200 text-amber-900 rounded-xl text-xs font-semibold transition flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Autofill Demo Customer Credentials</span>
            </button>
            <p className="text-[10px] text-zinc-400 text-center mt-1.5">
              (customer@example.com / customer123)
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-zinc-100 text-center space-y-3">
            <p className="text-xs text-zinc-600">
              Don&apos;t have an account yet?{' '}
              <Link href="/account/register" className="font-bold text-black hover:underline">
                Create Account
              </Link>
            </p>

            <div>
              <Link
                href="/admin/login"
                className="inline-flex items-center space-x-1.5 text-xs text-zinc-500 hover:text-black transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                <span>SA Boutique Staff &amp; Management Portal →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
