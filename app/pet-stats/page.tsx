'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import StatBar from '@/components/StatBar';
import { useStore } from '@/lib/store';
import { Heart, Utensils, Zap, Sparkles, Activity, TrendingUp } from 'lucide-react';

const weeklyHappiness = [72, 75, 70, 78, 80, 76, 75];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const metrics = [
  { label: 'Happiness', value: '75%', change: '+3%', icon: Heart, color: 'text-pink-400', trend: 'up' },
  { label: 'Hunger', value: '60%', change: '-10%', icon: Utensils, color: 'text-amber-400', trend: 'down' },
  { label: 'Energy', value: '80%', change: '+5%', icon: Zap, color: 'text-cyan-400', trend: 'up' },
  { label: 'Cleanliness', value: '70%', change: '+8%', icon: Sparkles, color: 'text-emerald-400', trend: 'up' },
];

export default function PetStatsPage() {
  const { petName, petEmoji, level, xp, totalAdventures, totalFun } = useStore();
  const maxH = Math.max(...weeklyHappiness);
  const minH = Math.min(...weeklyHappiness);
  const range = maxH - minH || 1;

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">{petName}&apos;s Stats</h1>
          <p className="text-[var(--pf-muted)] text-sm">Track your companion&apos;s health and growth over time.</p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" initial="initial" animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.05 } } }}>
          {metrics.map((m) => (
            <motion.div key={m.label} variants={{ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 } }}
              className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
              <m.icon className={`w-5 h-5 ${m.color} mb-3`} />
              <p className="text-2xl font-bold">{m.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className={`w-3 h-3 ${m.trend === 'up' ? 'text-emerald-400' : 'text-red-400 rotate-180'}`} />
                <span className={`text-xs ${m.trend === 'up' ? 'text-emerald-400' : 'text-amber-400'}`}>{m.change}</span>
                <span className="text-xs text-[var(--pf-muted)] ml-1">this week</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Happiness Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] mb-8">
          <h3 className="font-semibold mb-6">Happiness Trend (7 days)</h3>
          <div className="flex items-end gap-3 h-40">
            {weeklyHappiness.map((h, i) => {
              const pct = ((h - minH + 5) / (range + 10)) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-[var(--pf-muted)]">{h}%</span>
                  <motion.div initial={{ height: 0 }} animate={{ height: `${pct}%` }} transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-purple-500 to-pink-400 min-h-[4px]" />
                  <span className="text-xs text-[var(--pf-muted)]">{days[i]}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Lifetime Stats */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
            <p className="text-2xl font-bold">{level}</p>
            <p className="text-xs text-[var(--pf-muted)]">Level</p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
            <p className="text-2xl font-bold">{totalAdventures}</p>
            <p className="text-xs text-[var(--pf-muted)]">Adventures</p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
            <p className="text-2xl font-bold">{totalFun}</p>
            <p className="text-xs text-[var(--pf-muted)]">Fun Points</p>
          </div>
        </motion.div>

        {/* AI Insight */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl border border-purple-500/20 bg-purple-500/5">
          <h3 className="font-semibold mb-2 text-purple-300">🤖 MiMo Health Insight</h3>
          <p className="text-sm text-purple-200/80 mb-2">Based on {petName}&apos;s data from the past week:</p>
          <ul className="text-sm text-[var(--pf-muted)] space-y-1.5">
            <li>💕 Happiness is stable — keep up the daily play sessions</li>
            <li>🍖 Feeding schedule is consistent — great job!</li>
            <li>⚡ Energy dips on adventure days — consider resting before big quests</li>
            <li>🧼 Groom every 2 days for optimal cleanliness bonus</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
