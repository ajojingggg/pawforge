'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import XPBar from '@/components/XPBar';
import HappinessBadge from '@/components/HappinessBadge';
import StatBar from '@/components/StatBar';
import { useStore } from '@/lib/store';
import { Heart, Utensils, Sparkles, Zap, ChevronRight, Flame, PawPrint } from 'lucide-react';

export default function DashboardPage() {
  const { petName, petEmoji, petSpecies, level, xp, streak, happiness, hunger, energy, cleanliness, totalAdventures, totalFun } = useStore();

  const petMood = happiness >= 80 ? 'is feeling ecstatic!' : happiness >= 60 ? 'is happy and playful' : happiness >= 40 ? 'could use some love' : 'needs attention';

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">Welcome Back!</h1>
              <p className="text-[var(--pf-muted)] text-sm">{petName} {petMood}</p>
            </div>
            <HappinessBadge happiness={happiness} />
          </div>
          <XPBar xp={xp} level={level} />
        </motion.div>

        {/* Pet Display */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mb-8 p-8 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="text-7xl mb-4 inline-block">
            {petEmoji}
          </motion.div>
          <h2 className="text-xl font-bold">{petName}</h2>
          <p className="text-sm text-[var(--pf-muted)] capitalize">{petSpecies} · Level {level}</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" initial="initial" animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.05 } } }}>
          {[
            { label: 'Happiness', value: happiness, icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10' },
            { label: 'Hunger', value: hunger, icon: Utensils, color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { label: 'Energy', value: energy, icon: Zap, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            { label: 'Clean', value: cleanliness, icon: Sparkles, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          ].map((s) => (
            <motion.div key={s.label} variants={{ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 } }}
              className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
              <s.icon className={`w-5 h-5 ${s.color} mb-3`} />
              <p className="text-2xl font-bold">{s.value}%</p>
              <p className="text-xs text-[var(--pf-muted)] mt-1">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <Link href="/care" className="p-4 rounded-2xl border border-pink-500/20 bg-pink-500/5 hover:bg-pink-500/10 transition-all text-center">
            <Heart className="w-6 h-6 text-pink-400 mx-auto mb-2" />
            <span className="text-xs font-medium">Feed & Care</span>
          </Link>
          <Link href="/explore" className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10 transition-all text-center">
            <PawPrint className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <span className="text-xs font-medium">Adventures</span>
          </Link>
          <Link href="/inventory" className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 transition-all text-center">
            <Sparkles className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <span className="text-xs font-medium">Craft Gear</span>
          </Link>
        </div>

        {/* Streak + Summary */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-orange-400" />
              <span className="text-sm text-[var(--pf-muted)]">Care Streak</span>
            </div>
            <p className="text-3xl font-bold">{streak} <span className="text-sm font-normal text-[var(--pf-muted)]">days</span></p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
            <div className="flex items-center gap-2 mb-2">
              <PawPrint className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-[var(--pf-muted)]">Adventures</span>
            </div>
            <p className="text-3xl font-bold">{totalAdventures} <span className="text-sm font-normal text-[var(--pf-muted)]">done</span></p>
          </div>
        </div>

        {/* MiMo AI Insight */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl border border-purple-500/20 bg-purple-500/5">
          <h3 className="font-semibold mb-2 text-purple-300">🤖 MiMo Pet Insight</h3>
          <p className="text-sm text-purple-200/80 mb-2">Based on {petName}&apos;s recent behavior:</p>
          <ul className="text-sm text-[var(--pf-muted)] space-y-1.5">
            <li>💕 Happiness trending up — your play sessions are working!</li>
            <li>🍖 Hunger is moderate — consider a light snack before bedtime</li>
            <li>⚡ Energy levels good — perfect time for an adventure</li>
            <li>🧼 Grooming overdue — a quick brush will boost cleanliness</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
