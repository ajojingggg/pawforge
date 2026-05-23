'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Clock, Zap, Lock, CheckCircle2 } from 'lucide-react';

const diffColors: Record<string, string> = {
  easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  hard: 'text-red-400 bg-red-500/10 border-red-500/20',
  boss: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
};

const typeIcons: Record<string, string> = {
  explore: '🗺️', hunt: '🎯', train: '🏋️', play: '🎾', boss: '⚔️',
};

export default function AdventureCard({ adventure }: { adventure: any }) {
  if (adventure.locked) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] opacity-50 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-xl"><Lock className="w-5 h-5 text-zinc-500" /></div>
        <div className="flex-1">
          <h3 className="font-semibold text-zinc-500">{adventure.title}</h3>
          <p className="text-xs text-zinc-600">Complete previous adventures to unlock</p>
        </div>
      </motion.div>
    );
  }

  return (
    <Link href={`/adventure/${adventure.id}`}>
      <motion.div whileHover={{ scale: 1.01 }} className={`p-5 rounded-2xl border ${adventure.completed ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-[var(--pf-border)] bg-[var(--pf-surface)]'} flex items-center gap-4 transition-all hover:border-[var(--pf-primary)]/30`}>
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xl">{typeIcons[adventure.type] || '🗺️'}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold truncate">{adventure.title}</h3>
            {adventure.completed && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          </div>
          <p className="text-xs text-[var(--pf-muted)] truncate">{adventure.description}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${diffColors[adventure.difficulty]}`}>{adventure.difficulty}</span>
            <span className="flex items-center gap-1 text-[10px] text-[var(--pf-muted)]"><Clock className="w-3 h-3" />{adventure.duration}</span>
            <span className="flex items-center gap-1 text-[10px] text-[var(--pf-primary)]"><Zap className="w-3 h-3" />+{adventure.xpReward} XP</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
