'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import XPBar from '@/components/XPBar';
import { useStore } from '@/lib/store';
import { Gift, Star, Sparkles, Lock } from 'lucide-react';

const rewards = [
  { id: 'r1', name: 'Treat Pack', desc: '5 random treats', cost: 100, icon: '🎁', available: true },
  { id: 'r2', name: 'Energy Boost', desc: '+30 energy instantly', cost: 150, icon: '⚡', available: true },
  { id: 'r3', name: 'Grooming Kit', desc: 'Full spa treatment', cost: 200, icon: '🛁', available: true },
  { id: 'r4', name: 'Mystery Egg', desc: 'Hatches a rare accessory', cost: 500, icon: '🥚', available: true },
  { id: 'r5', name: 'XP Multiplier', desc: '2x XP for next adventure', cost: 300, icon: '✨', available: true },
  { id: 'r6', name: 'Legendary Treat', desc: 'Moon Pearl x1', cost: 800, icon: '🌙', available: false },
];

export default function RewardsPage() {
  const { xp, level, addXP } = useStore();

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Reward Shop</h1>
          <p className="text-[var(--pf-muted)] text-sm">Spend XP on treats, boosts, and special items</p>
        </motion.div>

        <div className="mb-8">
          <XPBar xp={xp} level={level} />
          <p className="text-xs text-[var(--pf-muted)] mt-2">Available XP: {xp}</p>
        </div>

        <div className="grid gap-4">
          {rewards.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`p-5 rounded-2xl border ${r.available ? 'border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/30' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] opacity-50'} flex items-center gap-4 transition-all`}>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl">{r.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold">{r.name}</h3>
                <p className="text-xs text-[var(--pf-muted)]">{r.desc}</p>
              </div>
              <button disabled={!r.available || xp < r.cost}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${r.available && xp >= r.cost ? 'bg-[var(--pf-primary)] text-white hover:bg-[var(--pf-primary)]/80' : 'bg-zinc-700 text-zinc-400 cursor-not-allowed'}`}>
                {r.available ? `${r.cost} XP` : <Lock className="w-4 h-4" />}
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
