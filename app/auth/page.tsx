'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store';
import { Mail, Wallet, ArrowRight } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const setAuth = useStore((s) => s.setAuth);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleEmailAuth = () => {
    if (!name || !email) return;
    setAuth(name, email);
    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 grid-pattern">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-4xl mb-4 block">🐾</span>
          <h1 className="text-2xl font-bold mb-2">Welcome to PawForge</h1>
          <p className="text-[var(--pf-muted)]">Sign in to meet your new companion</p>
        </div>
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] space-y-4">
            <div>
              <label className="text-sm text-[var(--pf-muted)] mb-1.5 block">Your Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-[var(--pf-surface-2)] border border-[var(--pf-border)] text-white placeholder:text-zinc-600 focus:outline-none focus:border-[var(--pf-primary)]/50 transition-colors" />
            </div>
            <div>
              <label className="text-sm text-[var(--pf-muted)] mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[var(--pf-surface-2)] border border-[var(--pf-border)] text-white placeholder:text-zinc-600 focus:outline-none focus:border-[var(--pf-primary)]/50 transition-colors" />
            </div>
            <button onClick={handleEmailAuth}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white font-semibold transition-all">
              <Mail className="w-4 h-4" /> Meet Your Pet <ArrowRight className="w-4 h-4 ml-auto" />
            </button>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--pf-muted)]">
            <div className="flex-1 h-px bg-[var(--pf-border)]" /><span>or</span><div className="flex-1 h-px bg-[var(--pf-border)]" />
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[var(--pf-border)] hover:border-[var(--pf-primary)]/30 text-[var(--pf-muted)] hover:text-white font-medium transition-all">
            <Wallet className="w-4 h-4" /> Connect Wallet
          </button>
        </div>
      </motion.div>
    </div>
  );
}
