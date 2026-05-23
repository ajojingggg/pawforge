'use client';
import { motion } from 'framer-motion';

export default function XPBar({ xp, level }: { xp: number; level: number }) {
  const xpInLevel = xp % 500;
  const pct = (xpInLevel / 500) * 100;
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--pf-primary)]/10 border border-[var(--pf-primary)]/20">
        <span className="text-sm font-bold text-[var(--pf-primary)]">{level}</span>
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-[var(--pf-muted)]">Level {level}</span>
          <span className="text-[var(--pf-primary)]">{xpInLevel}/500 XP</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--pf-surface-2)] overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
        </div>
      </div>
    </div>
  );
}
